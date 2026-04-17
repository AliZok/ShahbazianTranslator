"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, FileText, Stamp, Briefcase, CreditCard, Scale, Landmark, Languages } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const floatingIcons = [
  { icon: FileText, delay: "0s", position: "top-16 left-[10%]" },
  { icon: Stamp, delay: "0.5s", position: "top-24 right-[15%]" },
  { icon: Briefcase, delay: "1s", position: "bottom-32 left-[8%]" },
  { icon: CreditCard, delay: "1.5s", position: "bottom-24 right-[10%]" },
  { icon: Scale, delay: "2s", position: "top-40 left-[25%]" },
  { icon: Landmark, delay: "2.5s", position: "bottom-40 right-[25%]" },
]

export function Hero() {
  const { locale, t } = useLanguage()
  const Arrow = locale === 'fa' ? ArrowLeft : ArrowRight

  const getTitle = () => {
    if (locale === 'fa') return { line1: 'دارالترجمه رسمی', line2: 'شهبازیان' }
    if (locale === 'hy') return { line1: 'Shahbazyan', line2: 'Pashtoneakan Targmanutyun' }
    return { line1: 'Shahbazian', line2: 'Official Translation' }
  }

  const getBadgeText = () => {
    if (locale === 'fa') return 'مرجع حقوقی در ارمنستان'
    if (locale === 'hy') return 'Iravakan Kentron Hayastanum'
    return 'Legal Reference in Armenia'
  }

  const quickServices = [
    {
      icon: Stamp,
      title: locale === 'fa' ? 'مهر نوتار و اپوستیل' : locale === 'hy' ? 'Notar ev Apostil' : 'Notary & Apostille',
      subtitle: locale === 'fa' ? 'وزارت خارجه و دادگستری' : locale === 'hy' ? 'Petakan kazmakerputyunner' : 'Ministry Certified',
    },
    {
      icon: Briefcase,
      title: locale === 'fa' ? 'ورک پرمیت' : locale === 'hy' ? 'Ashkhatanki tuyltvutyun' : 'Work Permit',
      subtitle: locale === 'fa' ? 'اجازه کار' : locale === 'hy' ? 'Ashkhatanki iravunq' : 'Work Authorization',
    },
    {
      icon: Languages,
      title: locale === 'fa' ? 'ترجمه آلمانی' : locale === 'hy' ? 'Germaneren targmanutyun' : 'German Translation',
      subtitle: locale === 'fa' ? 'لگال + اپوستیل' : locale === 'hy' ? 'Legal + Apostil' : 'Legal + Apostille',
    },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background via-secondary/30 to-background py-20 lg:py-32 min-h-[90vh] flex items-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        
        {/* Floating Icons */}
        {floatingIcons.map((item, index) => (
          <div
            key={index}
            className={`absolute ${item.position} opacity-20 animate-float hidden lg:block`}
            style={{ animationDelay: item.delay }}
          >
            <div className="p-4 rounded-2xl bg-primary/10 backdrop-blur-sm border border-primary/20">
              <item.icon className="h-8 w-8 text-primary" />
            </div>
          </div>
        ))}

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,transparent_49%,rgba(33,28,162,0.03)_50%,transparent_51%,transparent_100%),linear-gradient(to_bottom,transparent_0%,transparent_49%,rgba(33,28,162,0.03)_50%,transparent_51%,transparent_100%)] bg-[size:60px_60px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary mb-8 border border-primary/20 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            {getBadgeText()}
          </div>
          
          {/* Title */}
          <h1 className="text-5xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
            {getTitle().line1}
            <span className="text-primary block mt-2">{getTitle().line2}</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg lg:text-xl text-muted-foreground mb-10 leading-relaxed text-pretty max-w-2xl mx-auto">
            {t.hero.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="lg" className="gap-2 w-full sm:w-auto text-base px-8 py-6 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all" asChild>
              <a href="tel:+37496680280">
                {t.hero.cta}
                <Arrow className="h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8 py-6 border-2 border-primary/30 text-primary hover:bg-primary/10 hover:border-primary transition-all" asChild>
              <a href="#services">
                {t.hero.ctaSecondary}
              </a>
            </Button>
          </div>

          {/* Quick Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {quickServices.map((service, index) => (
              <div 
                key={index}
                className="group relative flex items-center gap-4 bg-card/80 backdrop-blur-sm rounded-xl p-5 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 group-hover:from-primary group-hover:to-primary/80 transition-all duration-300">
                  <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div className={locale === 'fa' ? 'text-right' : 'text-left'}>
                  <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {service.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
