
export default async (req) => {
  const key = Netlify.env.get("WU_API_KEY");
  const station = "IZUTPH96";

  if (!key) {
    return Response.json(
      { error: "API-sleutel ontbreekt in Netlify" },
      { status: 500 }
    );
  }

  try {
    const url =
      `https://api.weather.com/v2/pws/observations/current?` +
      `stationId=${station}&format=json&units=m&apiKey=${key}`;

    const response = await fetch(url);
    if (!response.ok) {
      return Response.json(
        { error: "Weerdata ophalen is niet gelukt" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const obs = data.observations?.[0];

    if (!obs) {
      return Response.json(
        { error: "Geen meetgegevens gevonden" },
        { status: 404 }
      );
    }

    return Response.json({
      station,
      plaats: "Zutphen",
      temperatuur: obs.metric?.temp,
      gevoelstemperatuur: obs.metric?.heatIndex,
      luchtvochtigheid: obs.humidity,
      wind: obs.metric?.windSpeed,
      windrichting: obs.winddir,
      luchtdruk: obs.metric?.pressure,
      regen: obs.metric?.precipRate,
      bijgewerkt: obs.obsTimeLocal
    });
  } catch {
    return Response.json(
      { error: "Er ging iets mis bij het ophalen van de gegevens" },
      { status: 500 }
    );
  }
};
