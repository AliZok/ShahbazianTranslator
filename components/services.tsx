"use client"

import { 
  Stamp, 
  FileCheck,
  Briefcase,
  CreditCard,
  Scale,
  Landmark,
  Languages,
  CheckCircle2,
  ArrowRight,
  ArrowLeft
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

const servicesData = {
  fa: [
    {
      title: "مهر نوتار",
      description: "تایید مدارک با مهر نوتار رسمی",
      features: ["تایید رسمی مدارک", "مهر نوتار معتبر", "پذیرش در تمام ادارات"],
      icon: Stamp,
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "مهر اپوستیل",
      description: "مهر اپوستیل وزارت خارجه و وزارت دادگستری",
      features: ["وزارت خارجه", "وزارت دادگستری", "سفارت‌ها"],
      icon: FileCheck,
      gradient: "from-emerald-500/20 to-teal-500/20",
    },
    {
      title: "خدمات ورک پرمیت",
      description: "انجام امور اجازه کار در ارمنستان",
      features: ["مجوز کار رسمی", "پیگیری پرونده", "مشاوره تخصصی"],
      icon: Briefcase,
      gradient: "from-amber-500/20 to-orange-500/20",
    },
    {
      title: "خدمات کارت اقامت",
      description: "دریافت و تمدید کارت اقامت",
      features: ["دریافت اقامت", "تمدید کارت", "تغییر وضعیت"],
      icon: CreditCard,
      gradient: "from-rose-500/20 to-pink-500/20",
    },
    {
      title: "مشاوره حقوقی و قانونی",
      description: "مشاوره تخصصی در امور حقوقی",
      features: ["مشاوره رایگان اولیه", "راهنمایی قانونی", "پیگیری پرونده‌ها"],
      icon: Scale,
      gradient: "from-violet-500/20 to-purple-500/20",
    },
    {
      title: "افتتاح حساب فینتیبا",
      description: "کمک در افتتاح حساب Fintiba برای ویزای آلمان",
      features: ["راهنمایی کامل", "پشتیبانی فارسی", "تایید سریع"],
      icon: Landmark,
      gradient: "from-sky-500/20 to-indigo-500/20",
    },
    {
      title: "ترجمه مدارک آلمانی",
      description: "ترجمه رسمی + لگال مدارک + مهر اپوستیل",
      features: ["ترجمه رسمی", "لگال‌سازی", "مهر اپوستیل"],
      icon: Languages,
      gradient: "from-fuchsia-500/20 to-rose-500/20",
    },
  ],
  en: [
    {
      title: "Notary Stamp",
      description: "Document certification with official notary stamp",
      features: ["Official certification", "Valid notary stamp", "Accepted everywhere"],
      icon: Stamp,
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "Apostille Stamp",
      description: "Ministry of Foreign Affairs & Justice apostille",
      features: ["Foreign Ministry", "Ministry of Justice", "Embassies"],
      icon: FileCheck,
      gradient: "from-emerald-500/20 to-teal-500/20",
    },
    {
      title: "Work Permit Services",
      description: "Work permit processing in Armenia",
      features: ["Official work permit", "Case follow-up", "Expert consultation"],
      icon: Briefcase,
      gradient: "from-amber-500/20 to-orange-500/20",
    },
    {
      title: "Residence Card Services",
      description: "Residence card acquisition and renewal",
      features: ["Card acquisition", "Card renewal", "Status change"],
      icon: CreditCard,
      gradient: "from-rose-500/20 to-pink-500/20",
    },
    {
      title: "Legal Consultation",
      description: "Expert legal and juridical consulting",
      features: ["Free initial consultation", "Legal guidance", "Case follow-up"],
      icon: Scale,
      gradient: "from-violet-500/20 to-purple-500/20",
    },
    {
      title: "Fintiba Account Opening",
      description: "Assistance with Fintiba account for German visa",
      features: ["Complete guidance", "Persian support", "Fast approval"],
      icon: Landmark,
      gradient: "from-sky-500/20 to-indigo-500/20",
    },
    {
      title: "German Document Translation",
      description: "Official translation + Legalization + Apostille stamp",
      features: ["Official translation", "Legalization", "Apostille stamp"],
      icon: Languages,
      gradient: "from-fuchsia-500/20 to-rose-500/20",
    },
  ],
  hy: [
    {
      title: "Notar Knik",
      description: "Pastatneрi hastaтuм pashtoneakan notarov",
      features: ["Pashtoneakan hastatum", "Vaveр notar knik", "Yndunvuм amenur"],
      icon: Stamp,
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "Apostil Knik",
      description: "Artakin gortseri ev artadaтuтyan nakhararuтyunneri apostil",
      features: ["Artakin gortseri nakh.", "Artadaтuтyan nakh.", "Despanaтner"],
      icon: FileCheck,
      gradient: "from-emerald-500/20 to-teal-500/20",
    },
    {
      title: "Ashkhatanki Тuyltвuтyun",
      description: "Ashkhatanki тuyltвuтyan dzevakerpuм Hayastanuм",
      features: ["Pashtoneakan тuyltвuтyun", "Gortsi hetkntum", "Masnagitakan khorhrдatвuтyun"],
      icon: Briefcase,
      gradient: "from-amber-500/20 to-orange-500/20",
    },
    {
      title: "Katsuтyan Qarti Tsarayuтyunner",
      description: "Katsuтyan qarti dzerqberum ev еrkararayuм",
      features: ["Qarti dzerqberum", "Qarti erkararayuм", "Kargavijaкi pokhutyan"],
      icon: CreditCard,
      gradient: "from-rose-500/20 to-pink-500/20",
    },
    {
      title: "Iravakan Khorhrдatвuтyun",
      description: "Masnagitakan iravakan khorhrдatвuтyun",
      features: ["Anvjar skzbnaкan khorhrдatвuтyun", "Iravakan ughghekuтyun", "Gortseri hetkntum"],
      icon: Scale,
      gradient: "from-violet-500/20 to-purple-500/20",
    },
    {
      title: "Fintiba Hashvi Batsun",
      description: "Fintiba hashvi batsмan оzhandakuтyun germanakan vizayi hamar",
      features: ["Amboghjakan ughghekuтyun", "Parseren ajaktsutyan", "Arag hastatum"],
      icon: Landmark,
      gradient: "from-sky-500/20 to-indigo-500/20",
    },
    {
      title: "Germaneren Pastatneрi Targmanuтyun",
      description: "Pashtoneakan targmanuтyun + Legalizatsia + Apostil knik",
      features: ["Pashtoneakan targmanuтyun", "Legalizatsia", "Apostil knik"],
      icon: Languages,
      gradient: "from-fuchsia-500/20 to-rose-500/20",
    },
  ],
}

export function Services() {
  const { locale, t } = useLanguage()
  const services = servicesData[locale]
  const Arrow = locale === 'fa' ? ArrowLeft : ArrowRight

  const getMainTitle = () => {
    if (locale === 'fa') return 'خدمات حقوقی و ترجمه در ارمنستان'
    if (locale === 'hy') return 'Iravakan ev Targmanchakan Tsarayuтyunner Hayastanuм'
    return 'Legal and Translation Services in Armenia'
  }

  const getRequestText = () => {
    if (locale === 'fa') return 'درخواست خدمات'
    if (locale === 'hy') return 'Patvirel Tsarayuтyunny'
    return 'Request Service'
  }

  return (
    <section id="services" className="py-20 lg:py-28 bg-gradient-to-b from-secondary/30 via-secondary/50 to-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 border border-primary/20">
            {t.services.title}
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {getMainTitle()}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty text-lg">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-border bg-card"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <CardHeader className="relative">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:from-primary group-hover:to-primary/80 transition-all duration-300">
                    <Icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <CardTitle className="text-lg text-foreground group-hover:text-primary transition-colors">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative">
                  <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {/* Learn More Link */}
                  <div className="mt-4 pt-4 border-t border-border/50">
                    <a 
                      href="#contact" 
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                    >
                      {getRequestText()}
                      <Arrow className="h-4 w-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
