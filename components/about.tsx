"use client"

import { Shield, Award, Clock, Users, CheckCircle2, Sparkles } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function About() {
  const { locale, t } = useLanguage()

  const stats = [
    { 
      icon: Shield, 
      label: t.stats.quality, 
      value: t.stats.qualityValue,
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: Award, 
      label: t.stats.official, 
      value: t.stats.officialValue,
      color: "from-emerald-500 to-teal-500"
    },
    { 
      icon: Clock, 
      label: t.stats.hours, 
      value: t.stats.hoursValue,
      color: "from-amber-500 to-orange-500"
    },
    { 
      icon: Users, 
      label: t.stats.satisfaction, 
      value: t.stats.satisfactionValue,
      color: "from-rose-500 to-pink-500"
    },
  ]

  const features = locale === 'fa' 
    ? ['ترجمه رسمی به ۶ زبان زنده دنیا', 'تیم متخصص و مجرب', 'پشتیبانی ۷ روز هفته', 'تحویل سریع و به‌موقع']
    : locale === 'hy'
    ? ['Pashtoneakan targmanutyun 6 lezunerov', 'Masnagitakan tim', '7 or ajaktsutyan', 'Arag ev zhamanakir matutsun']
    : ['Official translation in 6 languages', 'Expert and experienced team', '7 days a week support', 'Fast and timely delivery']

  const getTitle = () => {
    if (locale === 'fa') return 'دارالترجمه رسمی شهبازیان'
    if (locale === 'hy') return 'Shahbazyan Pashtoneakan Targmanutyun'
    return 'Shahbazian Official Translation'
  }

  const getLanguageLabel = () => {
    if (locale === 'fa') return 'زبان'
    if (locale === 'hy') return 'Lezu'
    return 'Languages'
  }

  return (
    <section id="about" className="py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
              <Sparkles className="h-4 w-4" />
              {t.about.title}
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
              {getTitle()}
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed text-pretty text-lg">
              {t.about.description}
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed text-pretty">
              {t.about.goal}
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Side */}
          <div className="relative">
            {/* Decorative Element */}
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-3xl rotate-12 opacity-10" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-2xl -rotate-12 opacity-10" />
            
            <div className="grid grid-cols-2 gap-4 relative">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`} />
                  
                  <div className="relative">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} bg-opacity-20 flex items-center justify-center mb-4`}>
                      <stat.icon className="h-6 w-6 text-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-xl font-bold text-foreground">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Languages Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 lg:bottom-auto lg:-right-4 lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0">
              <div className="bg-primary text-primary-foreground rounded-2xl p-5 shadow-lg shadow-primary/30">
                <div className="text-center">
                  <p className="text-3xl font-bold">{locale === 'fa' ? '۶' : '6'}</p>
                  <p className="text-xs font-medium opacity-90">{getLanguageLabel()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
