import { NextResponse } from "next/server";

// Live train departures from Fintraffic's open Digitraffic API.
// GET /api/junat?station=RKL&limit=15
// Docs: https://www.digitraffic.fi/en/railway-traffic/

const API = "https://rata.digitraffic.fi/api/v1";
const HEADERS = { "Digitraffic-User": "ParpanetPlayground/parpanet.vercel.app" };

type TimeTableRow = {
  stationShortCode: string;
  type: "ARRIVAL" | "DEPARTURE";
  trainStopping: boolean;
  commercialStop?: boolean;
  commercialTrack?: string;
  cancelled: boolean;
  scheduledTime: string;
  liveEstimateTime?: string;
  actualTime?: string;
  differenceInMinutes?: number;
};

type Train = {
  trainNumber: number;
  trainType: string;
  trainCategory: string;
  commuterLineID?: string;
  cancelled: boolean;
  timeTableRows: TimeTableRow[];
};

type Station = { stationShortCode: string; stationName: string; passengerTraffic: boolean };

async function getStationNames(): Promise<Map<string, string>> {
  const res = await fetch(`${API}/metadata/stations`, { headers: HEADERS, next: { revalidate: 86400 } });
  if (!res.ok) return new Map();
  const stations: Station[] = await res.json();
  return new Map(stations.map((s) => [s.stationShortCode, s.stationName.replace(/ asema$/, "")]));
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const station = (searchParams.get("station") || "RKL").toUpperCase();
  const limit = Math.min(Math.max(Number(searchParams.get("limit")) || 15, 1), 30);

  if (!/^[A-ZÄÖÅ]{1,5}$/.test(station)) {
    return NextResponse.json({ error: "Virheellinen asemakoodi" }, { status: 400 });
  }

  try {
    const [names, trainsRes] = await Promise.all([
      getStationNames(),
      fetch(
        `${API}/live-trains/station/${encodeURIComponent(station)}?arrived_trains=0&arriving_trains=0&departed_trains=0&departing_trains=${limit + 10}&include_nonstopping=false`,
        { headers: HEADERS, cache: "no-store" }
      ),
    ]);

    if (names.size > 0 && !names.has(station)) {
      return NextResponse.json({ error: `Asemaa ${station} ei löydy` }, { status: 404 });
    }

    if (!trainsRes.ok) {
      return NextResponse.json({ error: `Digitraffic vastasi ${trainsRes.status}` }, { status: 502 });
    }

    const trains: Train[] = await trainsRes.json();
    const now = Date.now();

    const departures = trains
      .map((train) => {
        const rows = train.timeTableRows;
        const idx = rows.findIndex(
          (r) => r.stationShortCode === station && r.type === "DEPARTURE" && r.trainStopping && r.commercialStop !== false
        );
        if (idx < 0) return null;
        const row = rows[idx];
        if (row.actualTime) return null; // already left

        const time = row.liveEstimateTime || row.scheduledTime;
        const last = rows[rows.length - 1];
        const destCode = last.stationShortCode;
        const later = rows.slice(idx + 1).map((r) => r.stationShortCode);

        return {
          id: `${train.trainNumber}-${row.scheduledTime}`,
          line: train.commuterLineID || `${train.trainType} ${train.trainNumber}`,
          commuter: Boolean(train.commuterLineID),
          destination: names.get(destCode) || destCode,
          destinationCode: destCode,
          towardHelsinki: station !== "HKI" && later.includes("HKI"),
          track: row.commercialTrack || null,
          scheduledTime: row.scheduledTime,
          time,
          delayMinutes: row.differenceInMinutes ?? 0,
          cancelled: train.cancelled || row.cancelled,
        };
      })
      .filter((d): d is NonNullable<typeof d> => d !== null && new Date(d.time).getTime() > now - 60_000)
      .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())
      .slice(0, limit);

    return NextResponse.json({
      station,
      stationName: names.get(station) || station,
      updated: new Date().toISOString(),
      departures,
    });
  } catch {
    return NextResponse.json({ error: "Junatietoja ei saatu haettua" }, { status: 502 });
  }
}
