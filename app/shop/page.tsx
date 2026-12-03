import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Book, ScrollText, Archive } from "lucide-react"
import NextImage from "next/image"

export const metadata: Metadata = {
  title: "Studio | Tesla Energy Institute",
  description: "Browse our collection of books, art prints, posters, and more.",
}

const categories = [
  {
    title: "Publications",
    description: "Educational books and publications on energy, science, and Tesla's legacy.",
    icon: Book,
    image: "/images/studio-publications.png",
  },
  {
    title: "Tesla Patent's Art",
    description: "Artistic reproductions of Nikola Tesla's original patent drawings.",
    icon: ScrollText,
    image: "/images/studio-patent-art.png",
  },
  {
    title: "Vintage Reprints",
    description: "Classic reprints of historical documents and illustrations.",
    icon: Archive,
    image: "/images/studio-vintage-reprints.png",
  },
]

const patents = [
  { 
    number: "30172", 
    title: "System of Electrical Conversion and Distribution", 
    country: "Canadian Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-U5uRbFRryILeJnKrz4zZVQYKBjl9bP.jpg"
  },
  { 
    number: "685,953", 
    title: "Method of Intensifying and Utilizing Effects Transmitted Through Natural Media", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-KPFp22kDNB5Q3vpa5y0OkiS9Ppz0NG.jpg"
  },
  { 
    number: "359,748", 
    title: "Dynamo-Electric Machine", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-J5hVwJ3e8Hd9JeDEd90G0hQFyTfstp.jpg"
  },
  { 
    number: "1,119,732", 
    title: "Apparatus for Transmitting Electrical Energy", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-GTzV3JDUxJb93PaG0WLQek06a8Y3Ih.jpg"
  },
  { 
    number: "109865", 
    title: "Circuit Breaker with Liquid Conductor", 
    country: "German Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-oVpwcEOCHo8X4ggfAs85cREN5G32O1.jpg"
  },
  { 
    number: "613,735", 
    title: "Electric Circuit Controller", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-fSBbZ2s1My9GtQwqtLA3yzEz4OmuoM.jpg"
  },
  { 
    number: "609,248", 
    title: "Electric Circuit Controller", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-D1Z5lCWQP0upgtmoeZdhWXTzgsJ6cx.jpg"
  },
  { 
    number: "416,192", 
    title: "Method of Operating Electro-Magnetic Motors", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8-TIAAcJD6Qs0LYH32p6U5iS0tgvO1Hz.jpg"
  },
  { 
    number: "390,415", 
    title: "Dynamo-Electric Machine or Motor", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9-lfyZDpVXNnzlLWTZuf9CtrBhJQUjMZ.jpg"
  },
  { 
    number: "11,473", 
    title: "Improvements in Alternating Current Electro-Magnetic Motors", 
    country: "British Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10-WhJAiNRVPXGAElRa1YRPIRvsIXEFwS.jpg"
  },
  { 
    number: "685,956", 
    title: "Apparatus for Utilizing Effects Transmitted through Natural Media", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/11-2zm06YegDI5Ii5TjzTU5BocjvnfnI0.jpg"
  },
  { 
    number: "447,921", 
    title: "Alternating Electric Current Generator", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/12-AnZz7NkwDqJJ6pHEkl7605QkBs4JQj.jpg"
  },
  { 
    number: "14,550", 
    title: "Improvements Relating to the Insulation of Electric Conductors", 
    country: "British Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/13-lU5M1eIJGW1ZlWLBIUB4YEO1ThNkTI.jpg"
  },
  { 
    number: "609,250", 
    title: "Electrical Igniter for Gas Engines", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/14-cY1uLOVA4qzkrZoS4zADJPNL13Le7C.jpg"
  },
  { 
    number: "524,426", 
    title: "Electromagnetic Motor", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/15-2N2f8CxaXeLF6o69vex9n9zrBEB0FV.jpg"
  },
  { 
    number: "334,823", 
    title: "Commutator for Dynamo-Electric Machines", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/16-sdQJJ70CnWy7rdmH6IrsXApojBkQ9p.jpg"
  },
  { 
    number: "13,563", 
    title: "Improvements in, and Relating to, the Transmission of Electrical Energy", 
    country: "British Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/17-DBAjvShUk5oo9ix2dTL8zlz6aPvphg.jpg"
  },
  { 
    number: "685,958", 
    title: "Method of Utilizing of Radiant Energy", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/18-IThdwlUIfCjYG4uCGiYlBtfiPCqiT9.jpg"
  },
  { 
    number: "93255", 
    title: "Circuit Controller for Converting Currents with a Low Number of Turns into Currents with a High Number of Turns by Means of Capacitor Discharges", 
    country: "German Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/19-isTMYvSAmJZNOOrEVQePlsikDEliuU.jpg"
  },
  { 
    number: "568,176", 
    title: "Apparatus for Producing Electrical Currents of High Frequency and Potential", 
    country: "U.S. Patent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20-Sue6ys4M9QN7kMsxLJB1QwaMZxNQbj.jpg"
  },
]

export default function ShopPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20 font-sans">
        {/* Hero Section */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <p className="text-sm tracking-[0.2em] uppercase text-primary mb-6">
              Studio
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-8">
              Our Collection
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Browse our selection of books, art prints, and collectibles celebrating science, energy, and Tesla&apos;s legacy.
            </p>
          </div>
        </section>

        {/* Tesla Patents Marquee */}
        <section className="py-6 bg-foreground overflow-hidden">
          <div className="relative">
            <div className="flex animate-marquee">
              {[...patents, ...patents].map((patent, index) => (
                <div 
                  key={index} 
                  className="flex-shrink-0 mx-3 group"
                >
                  <div className="flex items-center gap-4 hover:bg-background/5 transition-colors p-2 rounded">
                    {/* Patent Image */}
                    <div className="relative w-32 h-44 flex-shrink-0 bg-background overflow-hidden">
                      <NextImage
                        src={patent.image}
                        alt={patent.title}
                        fill
                        className="object-contain"
                        sizes="128px"
                      />
                    </div>
                    {/* Patent Info */}
                    <div className="flex flex-col justify-center min-w-[180px] max-w-[240px]">
                      <span className="text-[10px] tracking-widest uppercase text-primary mb-1">
                        {patent.country}
                      </span>
                      <span className="text-base font-bold text-background/80 mb-1">
                        No. {patent.number}
                      </span>
                      <p className="text-xs text-background/50 leading-relaxed line-clamp-2">
                        {patent.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <div
                  key={category.title}
                  className="group bg-secondary border border-border overflow-hidden hover:bg-foreground hover:text-background transition-colors duration-300"
                >
                  {/* Category Image */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <NextImage
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-8">
                    <div className="w-14 h-14 flex items-center justify-center bg-primary/10 group-hover:bg-primary mb-6 transition-colors">
                      <category.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-background transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground group-hover:text-background/70 transition-colors">
                      {category.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Connect Box */}
            <div className="mt-16 bg-secondary border border-border p-8 lg:p-12 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Interested in Our Collection
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Connect with us to learn more about our publications, patent art, and vintage reprints.
              </p>
              <a href="/contact">
                <button className="bg-primary text-primary-foreground px-6 py-3 font-medium hover:bg-primary/90 transition-colors">
                  Connect
                </button>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
