// Variables Vercel : GEMINI_API_KEY, APP_CODE, GEMINI_MODEL (facultatif)
module.exports = async (req, res) => {
  const { GEMINI_API_KEY: key, APP_CODE: code, GEMINI_MODEL: model = "gemini-flash-latest" } = process.env;
  const fail = (s, m) => res.status(s).json({ error: { message: m } });
  if (req.method !== "POST") return fail(405, "Méthode refusée");
  if (!key || !code) return fail(500, "Variables GEMINI_API_KEY et APP_CODE à définir sur Vercel");
  if (req.headers["x-app-code"] !== code) return fail(401, "Code d’accès IA incorrect (Paramètres)");
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(req.body),
    });
    res.status(r.status).json(await r.json());
  } catch { fail(502, "Gemini injoignable"); }
};
