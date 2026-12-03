export function MissionSection() {
  return (
    <section className="py-24 lg:py-32 bg-secondary relative overflow-hidden font-sans">
      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="text-[20vw] font-bold text-primary/[0.05] tracking-tighter whitespace-nowrap">
          TESLA
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8">
          {/* Left Column - Main headline */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-primary" />
              <p className="text-sm tracking-[0.2em] uppercase text-primary font-semibold">
                Our Purpose
              </p>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.1] mb-8">
              Enable and service
              <span className="block text-primary">communities worldwide</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Tesla Energy Institute is dedicated to advancing humanity through research, development, innovation and education collaborative projects in science and engineering. We want to inspire and service businesses, educators, governments and society at large, to build Future of Energy — together.
            </p>
          </div>

          {/* Right Column - Mission/Vision cards */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Mission Card */}
            <div className="bg-foreground text-background p-8 lg:p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/30 blur-2xl group-hover:bg-primary/40 transition-colors" />
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-3 h-3 bg-primary" />
                  <h3 className="text-sm font-bold tracking-[0.15em] uppercase text-background/60">Mission Statement</h3>
                </div>
                <p className="text-xl lg:text-2xl font-medium leading-relaxed text-background/90">
                  We commit to breaking down barriers to education and igniting a relentless pursuit of knowledge for all.
                  <br />
                  <br />
                  By demanding curiosity, fostering dedication, and creating opportunities for real, hands-on involvement, we bring people together to learn, contribute, and lead within their communities. We don&apos;t just support education—we activate it.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-background border-2 border-foreground p-8 lg:p-10 relative overflow-hidden">
              <div className="flex items-center gap-4 mb-6">
                <span className="w-3 h-3 bg-primary" />
                <h3 className="text-sm font-bold tracking-[0.15em] uppercase text-muted-foreground">Vision Statement</h3>
              </div>
              <p className="text-xl lg:text-2xl font-medium leading-relaxed text-foreground mb-4">
                Empower people to innovate and shape the future.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A world where education is not a privilege but a shared force—driving people to chase knowledge, challenge limits, and build stronger, more connected communities through action.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
