import { Navigation } from "@/components/landing/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Users, ArrowRight, Search } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The Power of Creativity in Climate Action",
    excerpt: "How artists and creative professionals are leading the environmental movement through innovative storytelling and artistic expression.",
    date: "2026-04-10",
    author: "Sarah Mitchell",
    category: "Environmental Action",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Green Heroes Club: Empowering Youth Leaders",
    excerpt: "Explore how the Green Heroes Club initiative is transforming schools and communities by empowering young people to take environmental action.",
    date: "2026-04-05",
    author: "David Okafor",
    category: "Youth Programs",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "#AmGreenAtHome Campaign Reaches 1,000 Homes",
    excerpt: "A milestone celebration as our #AmGreenAtHome campaign inspires thousands of people to showcase their sustainability practices from home.",
    date: "2026-03-28",
    author: "Maria Santos",
    category: "Campaign Updates",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Sustainable Fashion: Award Winners Making a Difference",
    excerpt: "Discover the innovative designers pushing the boundaries of eco-friendly fashion and creating inspiring sustainable collections.",
    date: "2026-03-20",
    author: "Alex Chen",
    category: "Awards & Recognition",
    readTime: "5 min read",
  },
  {
    id: 5,
    title: "Building Communities Through Environmental Art",
    excerpt: "Learn how the Art for Green Initiative Forum brings together artists, activists, and communities to protect our planet through creativity.",
    date: "2026-03-15",
    author: "Jessica Thompson",
    category: "Art & Culture",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "Festival Preparation: June 5 Countdown Begins",
    excerpt: "We're 52 days away from the Global Green Heroes Festival! Here's what to expect and how to get involved in this year's celebration.",
    date: "2026-03-10",
    author: "Robert Williams",
    category: "Festival News",
    readTime: "4 min read",
  },
];

const categories = [
  "All Posts",
  "Festival News",
  "Environmental Action",
  "Youth Programs",
  "Campaign Updates",
  "Awards & Recognition",
  "Art & Culture",
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-12 bg-gradient-to-b from-primary/10 to-background">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-primary mb-6">
              <span className="w-12 h-px bg-accent" />
              Updates & Stories
            </span>
            <h1 className="text-5xl md:text-6xl font-display leading-tight mb-6">
              News & Updates
            </h1>
            <p className="text-xl text-foreground/70 max-w-3xl leading-relaxed">
              Stay connected with the latest announcements, stories, and developments from the Global Green Heroes Festival community.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-3 rounded-full bg-card border border-foreground/10 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 px-6 lg:px-12 border-b border-foreground/10 bg-card/30">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All Posts" ? "default" : "outline"}
                className={`rounded-full font-semibold ${
                  category === "All Posts"
                    ? "bg-primary hover:bg-primary/90 text-white"
                    : "border-foreground/20 text-foreground hover:border-accent hover:text-accent"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto">
          {/* Featured Post */}
          <Card className="mb-20 border-accent/30 overflow-hidden lg:col-span-2 hover:shadow-lg transition-all">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 bg-primary/10 aspect-square flex items-center justify-center">
                <div className="text-6xl">🌍</div>
              </div>
              <CardContent className="lg:col-span-2 p-8">
                <div className="mb-4 flex items-center gap-4 text-sm text-foreground/60">
                  <span className="bg-accent/20 text-accent px-3 py-1 rounded-full font-semibold">Featured</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(blogPosts[0].date).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="text-3xl font-display mb-4 text-foreground">{blogPosts[0].title}</h2>
                <p className="text-foreground/70 mb-6 leading-relaxed">{blogPosts[0].excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-foreground/60">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {blogPosts[0].author}
                    </span>
                    <span>{blogPosts[0].readTime}</span>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-white rounded-full">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>

          {/* Recent Posts */}
          <h2 className="text-3xl font-display mb-8">Recent Posts</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.slice(1).map((post) => (
              <Card
                key={post.id}
                className="overflow-hidden border-foreground/10 hover:border-accent/40 hover:shadow-lg transition-all group cursor-pointer"
              >
                <div className="bg-accent/5 aspect-video flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                  <div className="text-5xl">📰</div>
                </div>
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-display mb-3 text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-foreground/70 mb-6 text-sm leading-relaxed">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-foreground/10">
                    <div className="flex items-center gap-4 text-xs text-foreground/60">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString()}
                      </span>
                      <span>{post.readTime}</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-accent hover:text-accent hover:bg-accent/10"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-16">
            <Button 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 rounded-full font-semibold"
            >
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-6 lg:px-12 bg-primary">
        <div className="max-w-[800px] mx-auto text-center text-white">
          <h2 className="text-4xl font-display mb-6">Subscribe to Our Newsletter</h2>
          <p className="text-xl text-white/90 mb-10">
            Get the latest news, festival updates, and environmental stories delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/40 transition-colors"
            />
            <Button
              type="submit"
              className="bg-accent hover:bg-accent/90 text-primary rounded-full font-semibold px-8"
            >
              Subscribe
            </Button>
          </form>
          <p className="text-sm text-white/60 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </main>
  );
}
