import { DraftingCompass, Network } from "lucide-react"
import { motion } from "motion/react"
import { SKILLS, TRANSLATIONS } from "../constants"
import { useLanguage } from "../context/LanguageContext"

export const Skills = () => {
   const { language } = useLanguage()
   const t = TRANSLATIONS[language].skills
   const skillsList = SKILLS[language]

   return (
      <section id="skills" className="py-24 bg-slate-900/30">
         <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
               <div className="max-w-2xl">
                  <h2 className="text-primary font-bold text-sm tracking-widest uppercase mb-3">{t.tag}</h2>
                  <h3 className="text-4xl font-black">{t.title}</h3>
                  <p className="text-slate-400 mt-4 leading-relaxed">
                     {t.description}
                  </p>
               </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
               {skillsList.map((skill, index) => (
                  <motion.div
                     key={skill.title}
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: index * 0.1 }}
                     className="p-4 sm:p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-primary/50 transition-all group cursor-default"
                  >
                     <skill.icon className="size-10 text-primary mb-4 block group-hover:scale-110 transition-transform" />
                     <h4 className="font-bold text-lg">{skill.title}</h4>
                     <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-wide wrap-anywhere">{skill.subtitle}</p>
                  </motion.div>
               ))}
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
               <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-[auto_1fr] content-start items-center lg:items-start gap-4 lg:gap-x-6 lg:gap-y-1 p-6 lg:p-8 rounded-2xl bg-primary/5 border border-primary/20"
               >
                  <div className="lg:row-span-2 size-12 lg:size-16 rounded-full bg-primary/20 flex items-center justify-center">
                     <DraftingCompass className="size-6 lg:size-8 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold">{t.cleanArch.title}</h4>
                  <p className="col-span-2 lg:col-span-1 lg:col-start-2 text-slate-400 text-sm leading-relaxed">
                     {t.cleanArch.description}
                  </p>
               </motion.div>

               <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-[auto_1fr] content-start items-center lg:items-start gap-4 lg:gap-x-6 lg:gap-y-1 p-6 lg:p-8 rounded-2xl bg-primary/5 border border-primary/20"
               >
                  <div className="lg:row-span-2 size-12 lg:size-16 rounded-full bg-primary/20 flex items-center justify-center">
                     <Network className="size-6 lg:size-8 text-primary" />
                  </div>
                  <h4 className="text-xl font-bold">{t.patterns.title}</h4>
                  <p className="col-span-2 lg:col-span-1 lg:col-start-2 text-slate-400 text-sm leading-relaxed">
                     {t.patterns.description}
                  </p>
               </motion.div>
            </div>
         </div>
      </section>
   )
}
