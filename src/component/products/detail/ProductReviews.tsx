type Review = { author: string; rating: number; comment: string };

const samples: Record<string, Review[]> = {
  "everyday-tee": [
    { author: "Anya", rating: 5, comment: "The collar still sits flat after a few washes." },
    { author: "Dev", rating: 4, comment: "Soft enough for a whole day out. I sized up for a looser fit." },
  ],
  "copper-bomber": [{ author: "Ravi", rating: 5, comment: "Light enough to carry around and just right for a cool evening." }],
  "studio-hoodie": [{ author: "Mira", rating: 4, comment: "The hood is roomy and the pocket fits my phone. The sleeves run a little long." }],
  "breeze-dress": [{ author: "Leela", rating: 5, comment: "The skirt moves beautifully when I walk. Easy to wear on a hot day." }],
  "ridge-boot": [{ author: "Rohan", rating: 4, comment: "Took two walks to soften up. The soles feel steady on gravel." }],
  "night-boot": [{ author: "Nikhil", rating: 5, comment: "The slim shape works well with my straight-leg jeans." }],
  "cedar-chelsea": [{ author: "Sara", rating: 4, comment: "Easy to pull on and the elastic feels snug around my ankles." }],
  "court-sneaker": [{ author: "Arjun", rating: 5, comment: "I wore these all weekend and the cushioning held up well." }],
  "den-handbag": [{ author: "Anita", rating: 5, comment: "It keeps its shape even with just my keys and wallet inside." }],
  "trail-sling": [{ author: "Ali", rating: 4, comment: "Fits my essentials for a bike ride. A larger phone would be a squeeze." }],
  "mist-satchel": [{ author: "Riya", rating: 5, comment: "The gold buckles look lovely against the soft grey." }],
  "ember-backpack": [{ author: "Kiran", rating: 5, comment: "The deep red is my favourite part. I can find my keys easily in the zip pocket." }],
  "meridian-watch": [{ author: "Nina", rating: 5, comment: "I can read the time at a glance and the case sits flat under a cuff." }],
  "harbor-chrono": [{ author: "Raj", rating: 4, comment: "The strap was stiff for the first few days but has softened up nicely." }],
  "onyx-chrono": [{ author: "Zoya", rating: 5, comment: "The silver details stand out beautifully against the black dial." }],
  "silverline-watch": [{ author: "Sameer", rating: 5, comment: "Comfortable through a long workday. I like the simple round face." }],
  "halo-sunglasses": [{ author: "Isha", rating: 4, comment: "The frames feel light on my nose. A little wide for my face." }],
  "aviator-gold": [{ author: "Aman", rating: 5, comment: "The thin gold frame feels light even after a long drive." }],
  "bifold-wallet": [{ author: "Kabir", rating: 4, comment: "Fits my daily cards comfortably. A bit bulky when packed with receipts." }],
  "slate-wallet": [{ author: "Jay", rating: 5, comment: "Slips into my front pocket easily with four cards inside." }],
};

export default function ProductReviews({ slug }: { slug: string }) {
  const reviews = samples[slug] ?? [];
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);

  return (
    <section className="wrap pb-20" aria-labelledby="reviews-heading">
      <div className="grid gap-6 border-t border-gold/25 pt-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <h2 id="reviews-heading" className="font-display text-4xl text-gold">Product reviews</h2>
          {reviews.length > 0 && (
            <p className="mt-3 text-ivory/80">
              {(total / reviews.length).toFixed(1)} / 5 · {reviews.length} sample {reviews.length === 1 ? "review" : "reviews"}
            </p>
          )}
        </div>
        <div className="divide-y divide-gold/20">
          {reviews.length === 0 && <p>No reviews yet.</p>}
          {reviews.map(({ author, rating, comment }) => (
            <article key={author} className="py-6 first:pt-0">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">{author}</h3>
                <span role="img" aria-label={`${rating} out of 5 stars`} className="tracking-widest text-gold">
                  {"★".repeat(rating)}{"☆".repeat(5 - rating)}
                </span>
              </div>
              <p className="mt-2 text-lg text-ivory/85">{comment}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}