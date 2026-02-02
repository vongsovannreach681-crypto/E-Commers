"use client"

import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Code,
  Palette,
  Server,
  Globe,
  Heart,
  Star,
} from "lucide-react"

const skills = [
  { name: "Frontend Development", icon: Code, level: 95 },
  { name: "UI/UX Design", icon: Palette, level: 90 },
  { name: "Backend Development", icon: Server, level: 85 },
  { name: "Web Technologies", icon: Globe, level: 92 },
]

const stats = [
  { label: "គម្រោងដែលបានបញ្ចប់", value: "50+" },
  { label: "អតិថិជនពេញចិត្ត", value: "100+" },
  { label: "ឆ្នាំបទពិសោធន៍", value: "3+" },
  { label: "ផលិតផលក្នុងហាង", value: "6+" },
]

export default function CreatorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
          <div className="container mx-auto px-4 relative">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Profile Image */}
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                  <Image
                    src="/images/creator.jpg"
                    alt="Vorng Sovannreach"
                    width={320}
                    height={320}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-2 rounded-full font-medium shadow-lg">
                  អ្នកបង្កើត
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 text-center lg:text-left">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  វង សុវណ្ណរាជ
                </h1>
                <p className="text-xl text-primary font-medium mb-4">
                  Vorng Sovannreach
                </p>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                  ខ្ញុំជាអ្នកអភិវឌ្ឍន៍វេបសាយ និង អ្នករចនា UI/UX ដែលមានបទពិសោធន៍ក្នុងការបង្កើតវេបសាយ និង កម្មវិធីទំនើប។ 
                  ខ្ញុំមានចំណង់ចំណូលចិត្តក្នុងការបង្កើតបទពិសោធន៍អ្នកប្រើប្រាស់ដ៏ល្អ។
                </p>
                
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>កម្ពុជា</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>contact@reach.com</span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                  <Button asChild className="gap-2">
                    <a
                      href="https://t.me/ReachToTBot"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Send className="h-4 w-4" />
                      ទាក់ទងតាម Telegram
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="gap-2 bg-transparent">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="gap-2 bg-transparent">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <p className="text-3xl md:text-4xl font-bold text-primary mb-2">
                      {stat.value}
                    </p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                ជំនាញរបស់ខ្ញុំ
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                ខ្ញុំមានជំនាញក្នុងបច្ចេកវិទ្យាជាច្រើន ដើម្បីផ្តល់ដំណោះស្រាយល្អបំផុតសម្រាប់គម្រោងរបស់អ្នក
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {skills.map((skill, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-primary/10">
                        <skill.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{skill.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {skill.level}% ភាពស្ទាត់ជំនាញ
                        </p>
                      </div>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About the Project */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <Heart className="h-12 w-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-foreground mb-4">
                អំពីគម្រោងនេះ
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Reach E-commerce គឺជាវេបសាយលក់អនឡាញដែលខ្ញុំបានបង្កើតដោយប្រើបច្ចេកវិទ្យាទំនើបបំផុត។
                វេបសាយនេះត្រូវបានរចនាឡើងដើម្បីផ្តល់បទពិសោធន៍ទិញទំនិញដ៏ល្អបំផុតសម្រាប់អ្នកប្រើប្រាស់កម្ពុជា។
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <span className="px-4 py-2 bg-background rounded-full text-sm border">Next.js</span>
                <span className="px-4 py-2 bg-background rounded-full text-sm border">React</span>
                <span className="px-4 py-2 bg-background rounded-full text-sm border">TypeScript</span>
                <span className="px-4 py-2 bg-background rounded-full text-sm border">Tailwind CSS</span>
                <span className="px-4 py-2 bg-background rounded-full text-sm border">Telegram Bot</span>
              </div>

              <div className="flex items-center justify-center gap-1 text-yellow-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-yellow-400" />
                ))}
              </div>

              <Button asChild size="lg">
                <Link href="/products">ចាប់ផ្តើមទិញទំនិញ</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
