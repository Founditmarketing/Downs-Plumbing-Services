import { motion } from 'motion/react';
import { Star, MessageCircle, ArrowRight } from 'lucide-react';

const reviews = [
  {
    name: "Sarah Jenkins",
    date: "2 weeks ago",
    text: "Jonathan was incredibly professional and fixed our burst pipe in no time. Highly recommend Downs Plumbing! They are a true local authority.",
    rating: 5
  },
  {
    name: "Michael Roberts",
    date: "1 month ago",
    text: "Very reasonable prices and excellent work. They installed our new water heater and left the place spotless. Ambitious and professional crew.",
    rating: 5
  },
  {
    name: "Emily Davis",
    date: "3 months ago",
    text: "Fast response time for an emergency leak on a Sunday. Saved our home from major water damage. Thank you Jonathan!",
    rating: 5
  },
  {
    name: "David Thompson",
    date: "4 months ago",
    text: "Best plumbing service in Carrollton. Honest, upfront pricing and they really know what they are doing. Will definitely use them again.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
      {/* Abstract Piping Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M -100,100 L 200,100 L 200,400 L 600,400 L 600,200 L 1000,200"
            fill="transparent"
            stroke="#ffffff"
            strokeWidth="4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-blue-800 rounded-full mb-6">
            <MessageCircle className="w-8 h-8 text-blue-300" />
          </div>
          <h2 className="text-red-400 font-bold tracking-wide uppercase text-sm mb-2">Real-Time Feed</h2>
          <h3 className="text-4xl font-extrabold sm:text-5xl mb-6">
            What Our Customers Say
          </h3>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400 drop-shadow-md" />
            ))}
          </div>
          <p className="text-xl text-blue-100 font-medium">5.0 Average Rating on Google</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white text-gray-900 p-8 rounded-2xl shadow-xl border-t-4 border-red-500 flex flex-col h-full"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic flex-grow leading-relaxed">"{review.text}"</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="font-bold text-gray-900">{review.name}</span>
                <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded-full">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a href="#" className="inline-flex items-center gap-2 text-white font-bold hover:text-red-400 transition-colors">
            Read more reviews on Google <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
