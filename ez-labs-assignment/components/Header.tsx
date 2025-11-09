export default function Header() {
return (
<header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">EZ</div>
<div>
<h1 className="text-lg font-semibold">EZ Labs</h1>
<p className="text-xs text-slate-500">Frontend assignment</p>
</div>
</div>
<div className="flex items-center gap-4">
<nav className="hidden md:flex gap-6 text-sm text-slate-600">
<a href="#home">Home</a>
<a href="#contact">Contact</a>
</nav>
</div>
</header>
)
}