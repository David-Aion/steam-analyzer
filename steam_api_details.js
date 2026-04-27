export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const { id } = req.query;
  if (!id) return res.status(400).json({ error: 'Missing id' });

  const [detailsRes, reviewsRes] = await Promise.all([
    fetch(`https://store.steampowered.com/api/appdetails?appids=${id}&cc=us&l=english`),
    fetch(`https://store.steampowered.com/appreviews/${id}?json=1&language=all&purchase_type=all`)
  ]);

  const detailsData = await detailsRes.json();
  const reviewsData = await reviewsRes.json();

  res.json({
    details: detailsData[id]?.data || null,
    reviews: reviewsData.query_summary || null
  });
}
