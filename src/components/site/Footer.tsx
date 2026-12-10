import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, NAV, UNIVERSITY } from "@/lib/site";
import { LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <LogoMark className="h-9 w-9" />
            <span className="font-display text-lg font-bold">TECHITHON<span className="text-gradient">'27</span></span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            The annual technology festival of {UNIVERSITY}. Innovate. Compete. Create.
          </p>
          <p className="mt-4 font-mono text-xs text-accent">18 – 20 FEB 2027 · MUMBAI</p>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold">Explore</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted-foreground md:grid-cols-1">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:text-foreground">{n.label}</Link></li>
            ))}
            <li><Link to="/register" search={{}} className="hover:text-foreground">Register</Link></li>
            <li><Link to="/admin" className="hover:text-foreground">Admin</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold">Reach us</h3>
          <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className="break-all hover:text-foreground" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a className="hover:text-foreground" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{CONTACT.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © 2027 {UNIVERSITY} · TECHITHON'27. All rights reserved.
      </div>
    </footer>
  );
}
