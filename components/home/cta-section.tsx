export function CTASection() {
  return (
    <section className="py-24 lg:py-32 bg-primary relative overflow-hidden font-sans">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Large decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-background/5" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-background/5" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="flex justify-center">
          {/* Tesla Quote - Centered */}
          <div className="bg-background/10 backdrop-blur-sm p-8 lg:p-12 border border-primary-foreground/10 max-w-3xl w-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-primary-foreground/50" />
              <span className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60 font-semibold">Tesla&apos;s Words</span>
            </div>
            <blockquote>
              <p className="text-xl lg:text-2xl font-medium text-primary-foreground leading-relaxed mb-6">
                {'"The day science begins to study non-physical phenomena, it will make more progress in one decade than in all the previous centuries of its existence."'}
              </p>
              <footer className="text-primary-foreground/60 font-medium">
                — Nikola Tesla
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
