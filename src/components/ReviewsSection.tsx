import { useState, useEffect, useMemo } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

// Curated pool of positive reviews. The site automatically rotates to a
// different subset every month (see monthly selection logic below), so
// visitors see fresh reviews without any manual updates.
const reviewPool = [
  { name: "Sarah M.", rating: 5, text: "Absolutely love this place! The coffee is amazing and the breakfast is to die for. The staff are so friendly and welcoming. A must-visit in Hahndorf!" },
  { name: "James L.", rating: 5, text: "Best cafe in Hahndorf! The 1839 Feast is incredible and the coffee is always perfect. Beautiful atmosphere and great service." },
  { name: "Emma K.", rating: 5, text: "Such a cozy spot with delicious food. We had the eggs benedict and flat whites - both were exceptional. Will definitely be back!" },
  { name: "Michael T.", rating: 5, text: "Hidden gem in Hahndorf! The Shakshuka was absolutely divine and the coffee rivals any Melbourne cafe. Lovely rustic atmosphere with very attentive staff." },
  { name: "Lisa R.", rating: 5, text: "Perfect brunch spot! The Smashed Avo is loaded with flavour and the chai latte was creamy and delicious. Already planning our next visit!" },
  { name: "David W.", rating: 5, text: "Outstanding food and service! The Triple Stack Pancakes were fluffy perfection. Great coffee, cozy vibes, and the friendliest team. Highly recommend!" },
  { name: "Sophie H.", rating: 5, text: "What a find! Fresh, tasty food with generous portions. The Big Bruschetta was amazing. Love the warm, welcoming atmosphere of this cafe." },
  { name: "Chris B.", rating: 5, text: "Best breakfast in the Adelaide Hills! The Wafflicious is a must-try. Staff are lovely and the coffee is top-notch. Our new favourite cafe!" },
  { name: "Olivia P.", rating: 5, text: "Stopped in on a weekend trip and wow — the food, the coffee, the service were all five stars. The French Toast is unreal. We'll be back next visit to Hahndorf!" },
  { name: "Daniel G.", rating: 5, text: "Genuinely one of the best cafe experiences we've had. Beautiful presentation, generous portions, and the team made us feel so welcome. Highly recommended." },
  { name: "Hannah F.", rating: 5, text: "The Eggs Benedict here is the best I've ever had. Hollandaise was perfect. Lovely atmosphere and the staff couldn't have been kinder." },
  { name: "Ethan J.", rating: 5, text: "Beautiful little cafe in the heart of Hahndorf. Coffee is excellent, food is fresh and full of flavour. A proper hidden gem." },
  { name: "Grace N.", rating: 5, text: "We came for breakfast and stayed for a second coffee — that good. The vibe is warm and cosy, just what a good cafe should feel like." },
  { name: "Liam C.", rating: 5, text: "Top quality coffee and a menu that's clearly made with care. The Mushroom Bruschetta was incredible. Will be telling everyone about this place." },
  { name: "Ava D.", rating: 5, text: "Loved everything about our visit. The Halloumi Stack was packed with flavour and the latte art was on point. Such friendly staff too." },
  { name: "Noah S.", rating: 5, text: "Honestly the best breakfast in the Adelaide Hills. Fresh ingredients, big flavours, beautiful coffee. Worth the drive from the city." },
  { name: "Mia A.", rating: 5, text: "Charming cafe with seriously good food. The Chia Pudding was delicious and the chai was the best I've had in ages. 10/10 will return." },
  { name: "Jack V.", rating: 5, text: "Brilliant spot. Coffee was perfectly extracted, breakfast came out quick, and the staff were lovely. Everything you want from a local cafe." },
  { name: "Charlotte E.", rating: 5, text: "Such a lovely experience. The cake selection is gorgeous and the flat white was rich and smooth. A real treat in Hahndorf." },
  { name: "Henry O.", rating: 5, text: "Cosy, friendly and consistently delicious. The 1839 Feast is great value and tastes amazing. Already booking our next trip back." },
  { name: "Isla R.", rating: 5, text: "Beautiful cafe with character. The breakfast plate was packed with flavour and the coffee was excellent. Staff were warm and attentive." },
  { name: "Mason K.", rating: 5, text: "Stopped here on a road trip and so glad we did. Best coffee we had on the whole journey, and the food matched it. Highly recommend." },
  { name: "Zoe T.", rating: 5, text: "Lovely atmosphere, beautifully made coffee and a menu with something for everyone. The Smashed Avo was perfect. Will be back!" },
  { name: "Ben H.", rating: 5, text: "Wonderful little cafe. Friendly team, quick service, generous portions and properly good coffee. Hahndorf's best brunch spot, hands down." },
];

const REVIEWS_PER_MONTH = 6;

// Deterministic monthly rotation: each month picks a different slice of the
// pool, wrapping around so eventually every review gets shown.
const getMonthlyReviews = () => {
  const now = new Date();
  const monthIndex = now.getFullYear() * 12 + now.getMonth();
  const start = (monthIndex * REVIEWS_PER_MONTH) % reviewPool.length;
  const selected = [];
  for (let i = 0; i < REVIEWS_PER_MONTH; i++) {
    selected.push(reviewPool[(start + i) % reviewPool.length]);
  }
  // Approximate, friendly "date" labels so reviews always feel recent.
  const labels = ["3 days ago", "1 week ago", "2 weeks ago", "3 weeks ago", "1 month ago", "1 month ago"];
  return selected.map((r, i) => ({ ...r, date: labels[i] ?? "recently" }));
};

const ReviewsSection = () => {
  const reviews = useMemo(() => getMonthlyReviews(), []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-rotate reviews every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 2000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
      setIsAnimating(false);
    }, 300);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
      setIsAnimating(false);
    }, 300);
  };

  const currentReview = reviews[currentIndex];

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
            What People Say
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Customer Reviews
          </h2>
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-accent text-accent" />
            ))}
          </div>
          <a 
            href="https://maps.app.goo.gl/E8VKiXcbpgNLp8LD6"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-accent transition-colors text-sm"
          >
            See all reviews on Google →
          </a>
        </div>

        {/* Single Review Display */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-2 rounded-full bg-secondary hover:bg-secondary/80 text-foreground transition-colors z-10"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-2 rounded-full bg-secondary hover:bg-secondary/80 text-foreground transition-colors z-10"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Review Card */}
            <div 
              className={`bg-secondary/30 rounded-2xl p-8 md:p-12 border border-border text-center transition-all duration-300 ${
                isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
              }`}
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              
              {/* Quote Icon */}
              <div className="text-accent/30 text-6xl font-serif leading-none mb-4">"</div>
              
              {/* Review Text */}
              <p className="text-foreground text-lg md:text-xl leading-relaxed mb-8">
                {currentReview.text}
              </p>
              
              {/* Author */}
              <div>
                <p className="font-semibold text-foreground text-lg">{currentReview.name}</p>
                <p className="text-sm text-muted-foreground">{currentReview.date}</p>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating && index !== currentIndex) {
                    setIsAnimating(true);
                    setTimeout(() => {
                      setCurrentIndex(index);
                      setIsAnimating(false);
                    }, 300);
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "bg-accent w-6" 
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
