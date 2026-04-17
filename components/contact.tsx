"use client"

import { Phone, Clock, MapPin, MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

export function Contact() {
  const { locale, t } = useLanguage()

  const contactMethods = [
    {
      icon: Phone,
      title: t.contact.info.phone,
      value: "+374 96 680 280",
      href: "tel:+37496680280",
    },
    {
      icon: MessageCircle,
      title: t.contact.info.whatsapp,
      value: "+374 96 680 280",
      href: "https://wa.me/37496680280",
    },
    {
      icon: Send,
      title: t.contact.info.telegram,
      value: "+374 96 680 280",
      href: "https://t.me/+37496680280",
    },
  ]

  const getMainTitle = () => {
    if (locale === 'fa') return 'با ما در تماس باشید'
    if (locale === 'hy') return 'Kapvel Mez Het'
    return 'Get in Touch'
  }

  const getSocialText = () => {
    if (locale === 'fa') return 'ما را در شبکه‌های اجتماعی دنبال کنید'
    if (locale === 'hy') return 'Hetekel mez sotsialakan tsantsnerum'
    return 'Follow us on social media'
  }

  return (
    <section id="contact" className="py-20 lg:py-28 bg-muted relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 border border-primary/20">
            {t.contact.title}
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {getMainTitle()}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty text-lg">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <a 
                key={index} 
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border cursor-pointer bg-background overflow-hidden">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary transition-all duration-300">
                      <method.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2 text-lg">{method.title}</h3>
                    <p className="text-muted-foreground font-medium" dir="ltr">{method.value}</p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>

          {/* Main Contact Card */}
          <Card className="border-border overflow-hidden bg-background">
            <CardContent className="p-0">
              <div className="grid grid-cols-1">
                {/* Info Side */}
                <div className="p-8 lg:p-16 bg-white text-foreground relative overflow-hidden">
                  <div className="relative max-w-2xl mx-auto">
                    <h3 className="text-3xl font-bold mb-12 text-center">
                      {t.contact.contactInfo}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                      <div className="text-center">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                          <Clock className="h-6 w-6 text-primary" />
                        </div>
                        <p className="font-semibold mb-2">{t.contact.info.hours}</p>
                        <p className="text-muted-foreground text-sm">
                          {t.contact.info.hoursValue}
                        </p>
                      </div>

                      <div className="text-center">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                          <MapPin className="h-6 w-6 text-primary" />
                        </div>
                        <p className="font-semibold mb-2">
                          {t.contact.info.location}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {t.contact.info.locationValue}
                        </p>
                      </div>

                      <div className="text-center">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                          <Phone className="h-6 w-6 text-primary" />
                        </div>
                        <p className="font-semibold mb-2">{t.contact.info.phone}</p>
                        <p className="text-muted-foreground text-sm" dir="ltr">
                          +374 96 680 280
                        </p>
                      </div>
                    </div>

                    {/* Social Links */}
                    <div className="text-center">
                      <p className="text-sm font-medium mb-6">
                        {getSocialText()}
                      </p>
                      <div className="flex justify-center gap-4">
                        <a href="https://wa.me/37496680280" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-primary/10 hover:bg-primary/20 transition-all hover:scale-105">
                          <MessageCircle className="h-6 w-6 text-primary" />
                        </a>
                        <a href="https://t.me/+37496680280" target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-primary/10 hover:bg-primary/20 transition-all hover:scale-105">
                          <Send className="h-6 w-6 text-primary" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
