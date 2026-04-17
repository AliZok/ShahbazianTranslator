"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, FileText, Stamp, Briefcase, CreditCard, Scale, Landmark, Languages } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const floatingIcons = [
  { icon: FileText, delay: "0s", position: "top-20 left-[10%]" },
  { icon: Stamp, delay: "1s", position: "top-32 right-[12%]" },
  { icon: Briefcase, delay: "2s", position: "bottom-40 left-[8%]" },
  { icon: Scale, delay: "3s", position: "bottom-32 right-[15%]" },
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
    <section className="relative overflow-hidden bg-background py-10 lg:py-12 min-h-[90vh] flex items-center">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,transparent_49%,rgba(201,162,39,0.03)_50%,transparent_51%,transparent_100%),linear-gradient(to_bottom,transparent_0%,transparent_49%,rgba(201,162,39,0.03)_50%,transparent_51%,transparent_100%)] bg-[size:80px_80px]" />
        
        {/* Floating Icons */}
        {floatingIcons.map((item, index) => (
          <div
            key={index}
            className={`absolute ${item.position} opacity-10 animate-float hidden lg:block`}
            style={{ animationDelay: item.delay }}
          >
            <div className="p-4 rounded-2xl border border-primary/20">
              <item.icon className="h-8 w-8 text-primary" />
            </div>
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-8">
            <Image
              src="/ar-removebg-preview.png"
              alt="Shahbazian Logo"
              width={120}
              height={120}
              className="mx-auto w-24 h-24 lg:w-32 lg:h-32 object-contain"
            />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary mb-6 border border-primary/20">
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
            <Button size="lg" className="gap-2 w-full sm:w-auto text-base px-8 py-6" asChild>
              <a href="tel:+37496680280">
                {t.hero.cta}
                <Arrow className="h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8 py-6 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all" asChild>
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
                className="group relative flex items-center gap-4 bg-background rounded-xl p-5 border border-border hover:border-primary transition-all duration-300 cursor-pointer"
              >
                <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary transition-all duration-300">
                  <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div className={locale === 'fa' ? 'text-right' : 'text-left'}>
                  <p className="text-sm font-semibold text-foreground">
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
