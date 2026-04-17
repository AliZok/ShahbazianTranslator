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

  return (
    <section id="contact" className="py-20 lg:py-28 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            {t.contact.title}
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
            {locale === 'fa' ? 'با ما در تماس باشید' : 'Get in Touch'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <a 
                key={index} 
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border cursor-pointer bg-card">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <method.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{method.title}</h3>
                    <p className="text-muted-foreground" dir="ltr">{method.value}</p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>

          <Card className="border-border overflow-hidden bg-card">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-8 bg-primary text-primary-foreground">
                  <h3 className="text-xl font-bold mb-6">
                    {locale === 'fa' ? 'اطلاعات تماس' : 'Contact Info'}
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-full bg-primary-foreground/10">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">{t.contact.info.hours}</p>
                        <p className="text-primary-foreground/80 text-sm">
                          {t.contact.info.hoursValue}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-full bg-primary-foreground/10">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">
                          {locale === 'fa' ? 'موقعیت' : 'Location'}
                        </p>
                        <p className="text-primary-foreground/80 text-sm">
                          {locale === 'fa' ? 'ایروان، ارمنستان' : 'Yerevan, Armenia'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-full bg-primary-foreground/10">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">{t.contact.info.phone}</p>
                        <p className="text-primary-foreground/80 text-sm" dir="ltr">
                          +374 96 680 280
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-card">
                  <h3 className="text-xl font-bold text-foreground mb-6">
                    {locale === 'fa' ? 'ارسال پیام' : 'Send Message'}
                  </h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t.contact.form.name}
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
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
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="+374 ..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t.contact.form.message}
                      </label>
                      <textarea
                        rows={3}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        placeholder={t.contact.form.message}
                      />
                    </div>
                    <Button type="submit" className="w-full">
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
