function VisualShowcase() {
  return (
    <section className="py-20 bg-primaryDark">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl text-white font-semibold text-center mb-12">
          Crafted Hospitality Experiences
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
            alt="Luxury restaurant interior with modern dining layout"
            className="rounded-2xl object-cover h-56 w-full"
          />

          <img
            src="https://images.unsplash.com/photo-1529042410759-befb1204b468"
            alt="Chef presenting gourmet plated dish"
            className="rounded-2xl object-cover h-56 w-full"
          />

          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="Fine dining food styling and presentation"
            className="rounded-2xl object-cover h-56 w-full"
          />

          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
            alt="Elegant restaurant ambience with premium seating"
            className="rounded-2xl object-cover h-56 w-full"
          />
        </div>
      </div>
    </section>
  );
}

export default VisualShowcase;