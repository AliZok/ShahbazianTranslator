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
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Info Side */}
                <div className="p-8 lg:p-10 bg-primary text-primary-foreground relative overflow-hidden">
                  <div className="relative">
                    <h3 className="text-2xl font-bold mb-8">
                      {t.contact.contactInfo}
                    </h3>
                    
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary-foreground/10">
                          <Clock className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold mb-1">{t.contact.info.hours}</p>
                          <p className="text-primary-foreground/80 text-sm">
                            {t.contact.info.hoursValue}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary-foreground/10">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold mb-1">
                            {t.contact.info.location}
                          </p>
                          <p className="text-primary-foreground/80 text-sm">
                            {t.contact.info.locationValue}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary-foreground/10">
                          <Phone className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold mb-1">{t.contact.info.phone}</p>
                          <p className="text-primary-foreground/80 text-sm" dir="ltr">
                            +374 96 680 280
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Social Links */}
                    <div className="mt-10 pt-8 border-t border-primary-foreground/20">
                      <p className="text-sm font-medium mb-4">
                        {getSocialText()}
                      </p>
                      <div className="flex gap-3">
                        <a href="https://wa.me/37496680280" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                          <MessageCircle className="h-5 w-5" />
                        </a>
                        <a href="https://t.me/+37496680280" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                          <Send className="h-5 w-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Side */}
                <div className="p-8 lg:p-10 bg-background">
                  <h3 className="text-2xl font-bold text-foreground mb-8">
                    {t.contact.sendMessage}
                  </h3>
                  <form className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t.contact.form.name}
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3.5 rounded-xl border border-border bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder={t.contact.form.name}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t.contact.form.phone}
                      </label>
                      <input
                        type="tel"
                        dir="ltr"
                        className="w-full px-4 py-3.5 rounded-xl border border-border bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="+374 ..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t.contact.form.message}
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3.5 rounded-xl border border-border bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all"
                        placeholder={t.contact.form.message}
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full py-6 text-base font-semibold">
                      {t.contact.form.submit}
                    </Button>
                  </form>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
