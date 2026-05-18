"use client";

import Image from "next/image";
import {
  Search,
  Bell,
  FileText,
  ShoppingCart,
  Package,
  AlertTriangle,
  TrendingUp,
  Printer,
  Send,
  CheckCircle2,
  Layers3,
  CreditCard,
  Users,
  BarChart3,
  Building2,
  Store,
  Boxes,
  Activity,
  Truck,
  Wallet,
  ArrowUpRight,
  Clock3,
  ShieldCheck,
} from "lucide-react";

export default function MaisonPresseERP() {
  const products = [
    {
      name: "Cahier Oxford Premium",
      category: "Papeterie scolaire",
      price: "3 500 FCFA",
      stock: "En stock",
      agency: "Glass",
      color:
        "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
    },
    {
      name: "Ramette Papier A4 Double A",
      category: "Bureautique",
      price: "5 500 FCFA",
      stock: "Stock faible",
      agency: "Centre-ville",
      color:
        "bg-orange-500/15 text-orange-400 border border-orange-500/20",
    },
    {
      name: "Stylo Parker Luxe",
      category: "Premium",
      price: "18 000 FCFA",
      stock: "Indisponible",
      agency: "Okala",
      color: "bg-red-500/15 text-red-400 border border-red-500/20",
    },
    {
      name: "Calculatrice Casio FX",
      category: "Scolaire",
      price: "15 000 FCFA",
      stock: "En stock",
      agency: "Glass",
      color:
        "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-[#070b17] text-white overflow-hidden">
      {/* BACKGROUND */}
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-cyan-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[-250px] right-[-100px] w-[500px] h-[500px] bg-indigo-500/10 blur-3xl rounded-full" />
      </div>

      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 h-screen w-[92px] bg-white/5 border-r border-white/10 backdrop-blur-xl z-50 hidden xl:flex flex-col items-center py-6">
        <div className="w-16 h-16 rounded-3xl bg-white flex items-center justify-center overflow-hidden shadow-2xl">
          <Image
            src="/logo.png"
            alt="Logo"
            width={50}
            height={50}
            className="object-contain"
          />
        </div>

        <div className="flex flex-col gap-5 mt-10">
          {[
            BarChart3,
            Package,
            ShoppingCart,
            Users,
            FileText,
            Wallet,
            Truck,
            Store,
          ].map((Icon, index) => (
            <button
              key={index}
              className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-cyan-400 hover:text-slate-900 transition"
            >
              <Icon size={22} />
            </button>
          ))}
        </div>

        <div className="mt-auto">
          <button className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
            <Bell size={22} />
          </button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div className="xl:ml-[92px] relative z-10">
        {/* HEADER */}
        <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#070b17]/80 border-b border-white/10">
          <div className="max-w-[1600px] mx-auto px-6 py-5 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black tracking-tight">
                Plateforme intélligente de Gestion
              </h1>

              <p className="text-slate-400 mt-1">
                Maison de la Presse Gabon • Gestion commerciale centralisée
              </p>
            </div>

            <div className="hidden xl:flex items-center gap-4">
              <div className="relative">
                <Search
                  className="absolute left-4 top-3.5 text-slate-500"
                  size={18}
                />

                <input
                  type="text"
                  placeholder="Recherche intelligente..."
                  className="w-96 bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-white outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>

              <button className="relative p-3 rounded-2xl bg-white/5 border border-white/10">
                <Bell size={20} />

                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-xs flex items-center justify-center">
                  8
                </span>
              </button>

              <button className="px-5 py-3 rounded-2xl bg-cyan-400 text-slate-900 font-black shadow-2xl">
                Nouveau devis
              </button>
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <main className="max-w-[1600px] mx-auto px-6 py-8 space-y-8">
          {/* HERO */}
          <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#172554] p-10 shadow-2xl">
            <div className="absolute right-[-80px] top-[-80px] w-[320px] h-[320px] bg-cyan-400/10 rounded-full blur-3xl" />

            <div className="grid xl:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm">
                  <Activity size={16} />
                  Synchronisation temps réel • Multi-agences • ERP Cloud
                </div>

                <h2 className="text-6xl font-black leading-tight mt-6">
                  Plateforme intélligente 
                  <br />
                  de Gestion
                </h2>

                <p className="mt-6 text-slate-300 text-lg leading-relaxed max-w-2xl">
                  ERP nouvelle génération conçue pour
                  centraliser les ventes, le catalogue, les stocks,
                  les devis et les opérations commerciales de la
                  Maison de la Presse Gabon.
                </p>

                <div className="flex gap-4 mt-8">
                  <button className="px-7 py-4 rounded-2xl bg-cyan-400 text-slate-900 font-black shadow-2xl flex items-center gap-2">
                    Accéder au catalogue
                    <ArrowUpRight size={18} />
                  </button>

                  <button className="px-7 py-4 rounded-2xl border border-white/10 bg-white/5">
                    Dashboard analytics
                  </button>
                </div>
              </div>

              {/* LIVE DASHBOARD */}
              <div className="grid grid-cols-2 gap-5">
                {[
                  {
                    title: "Ventes du mois",
                    value: "38M FCFA",
                    icon: TrendingUp,
                  },
                  {
                    title: "Produits actifs",
                    value: "12 480",
                    icon: Package,
                  },
                  {
                    title: "Clients B2B",
                    value: "4 280",
                    icon: Building2,
                  },
                  {
                    title: "Agences",
                    value: "03",
                    icon: Store,
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/5 border border-white/10 rounded-[28px] p-6 backdrop-blur-xl"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 flex items-center justify-center">
                      <item.icon className="text-cyan-400" />
                    </div>

                    <p className="text-slate-400 text-sm mt-5">
                      {item.title}
                    </p>

                    <h3 className="text-4xl font-black mt-2">
                      {item.value}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* MODULES */}
          <section className="grid md:grid-cols-2 xl:grid-cols-5 gap-6">
            {[
              {
                title: "Catalogue",
                icon: Package,
              },
              {
                title: "Stocks",
                icon: Boxes,
              },
              {
                title: "CRM Clients",
                icon: Users,
              },
              {
                title: "Facturation",
                icon: CreditCard,
              },
              {
                title: "Synchronisation",
                icon: Layers3,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group bg-white/5 border border-white/10 rounded-[30px] p-6 hover:border-cyan-400/30 hover:bg-white/10 transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 flex items-center justify-center">
                  <item.icon className="text-cyan-400" />
                </div>

                <h3 className="text-xl font-bold mt-5">
                  {item.title}
                </h3>

                <p className="text-slate-400 text-sm mt-2">
                  Gestion intelligente ERP
                </p>
              </div>
            ))}
          </section>

          {/* GRID */}
          <section className="grid xl:grid-cols-4 gap-7">
            {/* PRODUCTS */}
            <div className="xl:col-span-3 bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-xl">
              <div className="p-7 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-black">
                    Catalogue synchronisé
                  </h2>

                  <p className="text-slate-400 mt-1">
                    Synchronisation automatique des produits,
                    prix et disponibilités
                  </p>
                </div>

                <button className="px-5 py-3 rounded-2xl bg-cyan-400 text-slate-900 font-black">
                  Synchroniser maintenant
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5 text-slate-400 text-sm">
                    <tr>
                      <th className="text-left px-7 py-5">
                        Produit
                      </th>
                      <th className="text-left px-7 py-5">
                        Catégorie
                      </th>
                      <th className="text-left px-7 py-5">
                        Prix
                      </th>
                      <th className="text-left px-7 py-5">
                        Agence
                      </th>
                      <th className="text-left px-7 py-5">
                        Stock
                      </th>
                      <th className="text-left px-7 py-5">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((product, index) => (
                      <tr
                        key={index}
                        className="border-t border-white/5 hover:bg-white/5 transition"
                      >
                        <td className="px-7 py-5 font-semibold">
                          {product.name}
                        </td>

                        <td className="px-7 py-5 text-slate-400">
                          {product.category}
                        </td>

                        <td className="px-7 py-5 font-medium">
                          {product.price}
                        </td>

                        <td className="px-7 py-5">
                          <span className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm">
                            {product.agency}
                          </span>
                        </td>

                        <td className="px-7 py-5">
                          <span
                            className={`px-4 py-2 rounded-full text-sm font-medium ${product.color}`}
                          >
                            {product.stock}
                          </span>
                        </td>

                        <td className="px-7 py-5">
                          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-400 text-slate-900 font-bold text-sm">
                            <ShoppingCart size={16} />
                            Ajouter
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="space-y-7">
              {/* QUOTE */}
              <div className="bg-white/5 border border-white/10 rounded-[32px] p-7 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black">
                      Devis intelligent
                    </h2>

                    <p className="text-slate-400 mt-1">
                      PDF • WhatsApp • CRM
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 flex items-center justify-center">
                    <FileText className="text-cyan-400" />
                  </div>
                </div>

                <div className="mt-7 space-y-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-sm text-slate-400">
                      Client
                    </p>

                    <h3 className="font-bold mt-1">
                      Groupe Scolaire Excellence
                    </h3>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex justify-between text-sm">
                      <span>Total devis</span>
                      <span>380 000 FCFA</span>
                    </div>

                    <div className="flex justify-between text-sm mt-3">
                      <span>Statut</span>
                      <span className="text-emerald-400">
                        Validé
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <button className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-white text-slate-900 font-black">
                    <Printer size={18} />
                    PDF
                  </button>

                  <button className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-cyan-400 text-slate-900 font-black">
                    <Send size={18} />
                    WhatsApp
                  </button>
                </div>
              </div>

              {/* ALERTS */}
              <div className="bg-white/5 border border-white/10 rounded-[32px] p-7 backdrop-blur-xl space-y-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-emerald-400" />

                  <div>
                    <p className="font-semibold">
                      Synchronisation active
                    </p>

                    <p className="text-sm text-slate-400">
                      Dernière sync : il y a 2 min
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <AlertTriangle className="text-orange-400" />

                  <div>
                    <p className="font-semibold">
                      84 ruptures détectées
                    </p>

                    <p className="text-sm text-slate-400">
                      Alertes intelligentes multi-agences
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock3 className="text-cyan-400" />

                  <div>
                    <p className="font-semibold">
                      Synchronisation temps réel
                    </p>

                    <p className="text-sm text-slate-400">
                      Monitoring automatique des produits
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}