"use client";

export default function Bussit() {
  const stops = [
    { name: "Jokiniemen Koulu V6227", src: "https://omatnaytot.hsl.fi/view?cont=ZKizUezDfAHW3uegFocvxw==" },
    { name: "Eino Sirenin Katu V6226", src: "https://omatnaytot.hsl.fi/view?cont=e4vAu-81XbYfAVKfelwoPQ==" },
    { name: "Tikkurilan Koulu V6231", src: "https://omatnaytot.hsl.fi/view?cont=S94C4jGR9ChC89Qv7ZeeEg==" },
    { name: "Ikea-Jumbo", src: "https://omatnaytot.hsl.fi/static/?url=10f7926b-88a7-5058-a72d-2149d92fca19" },
    { name: "Kumpula-Koivukylä/Mikkola/A'Mark", src: "https://omatnaytot.hsl.fi/view?cont=V-MaPnrD7JjYCPjg308EzQ=="}
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-10">Bussit 🚍</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {stops.map((stop, i) => (
          <div key={i} className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-center">{stop.name}</span>
            <div className="relative w-full" style={{ paddingBottom: "70%" }}>
              <embed
                src={stop.src}
                className="absolute inset-0 w-full h-full pointer-events-none rounded-lg"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}