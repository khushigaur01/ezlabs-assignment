import Header from '../components/Header'
import ContactForm from '../components/ContactForm'
import ThemeToggle from '../components/ThemeToggle'


export default function Home() {
return (
<main className="min-h-screen">
<Header />
<section id="home" className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 items-center">
<div className="space-y-6 fade-in">
<h2 className="text-4xl font-extrabold">Build a beautiful Home Page — EZ Labs</h2>
<p className="text-slate-600">Recreate the provided Figma UI and integrate the contact form. This demo includes extra UX touches like theme toggle and subtle animations.</p>
<div className="flex gap-3">
<a href="#contact" className="px-4 py-2 rounded-md border">Contact Us</a>
<ThemeToggle />
</div>
</div>
<div className="rounded-xl p-6 bg-slate-50 shadow-md fade-in">
<h3 className="text-xl font-semibold mb-4">Get in touch</h3>
<ContactForm />
</div>
</section>


<footer className="border-t mt-12 py-6 text-center text-sm text-slate-500">Made with care • EZ Labs Assignment</footer>
</main>
)
}