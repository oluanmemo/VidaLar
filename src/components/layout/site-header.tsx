"use client";

import { ChevronDown, Stethoscope, HeartHandshake, Car, Activity, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { SiteBrand } from "@/components/layout/site-brand";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { AppIcon } from "@/components/ui/icon";
import {
  desktopNavigation,
  primaryNavigation,
  siteContact,
  type NavigationItem,
} from "@/lib/site-navigation";
import { cn } from "@/lib/utils";

const headerAvailabilityLabel = "Atendimento 24h";
const headerCtaLabel = "Falar com nossa equipe";

function HeaderBrand({ isLight = false }: { isLight?: boolean }) {
  return (
    <Link href="/" className="flex items-center" aria-label="VidaLar Saúde">
      <SiteBrand priority variant={isLight ? "light" : "default"} />
    </Link>
  );
}

function Chevron({
  className,
  open = false,
}: {
  className?: string;
  open?: boolean;
}) {
  return (
    <AppIcon
      icon={ChevronDown}
      className={cn(
        "transition duration-300 ease-out",
        open && "rotate-180",
        className,
      )}
      size="sm"
    />
  );
}

function isNavigationActive(currentPathname: string, item: NavigationItem) {
  const isRouteLink = !item.href.includes("#");

  return item.href === "/"
    ? currentPathname === "/"
    : isRouteLink &&
        (currentPathname === item.href ||
          currentPathname.startsWith(`${item.href}/`));
}

function DesktopDropdownPanel({
  currentPathname,
  item,
}: {
  currentPathname: string;
  item: NavigationItem;
}) {
  const [hoveredChildUrl, setHoveredChildUrl] = useState<string | null>(null);

  const mainLinks = item.children?.filter((c) => c.href !== "/servicos") || [];
  const allServicesLink = item.children?.find((c) => c.href === "/servicos");

  const activeHover =
    mainLinks.find((c) => c.href === hoveredChildUrl) ||
    mainLinks[0] ||
    allServicesLink;

  const serviceIcons: Record<string, React.ElementType> = {
    "/servicos/home-care": Stethoscope,
    "/servicos/cuidador": HeartHandshake,
    "/servicos/acompanhamento": Car,
    "/servicos/monitoramento-de-pacientes": Activity,
  };

  return (
    <div className="pointer-events-none absolute left-1/2 top-full z-40 mt-3 w-[620px] -translate-x-1/2 opacity-0 transition duration-200 ease-out group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
      <div className="surface-panel flex overflow-hidden rounded-[1.55rem] p-2 shadow-[0_16px_48px_-12px_rgba(29,64,74,0.22)]">
        {/* Menu Column */}
        <div className="flex w-[330px] flex-col justify-between border-r border-line/60 bg-white/40 pb-2 pt-3">
          <div className="flex flex-col gap-2 px-3">
            <div className="mb-1 px-3">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand/70">
                {item.label}
              </p>
            </div>

            {mainLinks.map((child) => {
              const isHovered = hoveredChildUrl === child.href;
              const isActive = currentPathname === child.href;
              const Icon = serviceIcons[child.href];

              return (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={(e) => e.currentTarget.blur()}
                  onMouseEnter={() => setHoveredChildUrl(child.href)}
                  onFocus={() => setHoveredChildUrl(child.href)}
                  className={cn(
                    "group/link relative flex items-center gap-3 rounded-[1.1rem] px-3 py-3 transition-all duration-200 ease-out hover:bg-panel-muted/70 focus-visible:bg-panel-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                    isActive && "bg-panel-muted/70",
                  )}
                >
                  <div
                    className={cn(
                      "absolute left-0 top-1/2 h-0 w-1 -translate-y-1/2 rounded-r-full bg-brand transition-all duration-200",
                      isHovered || isActive ? "h-6 opacity-100" : "opacity-0",
                    )}
                  />
                  {Icon && (
                    <div
                      className={cn(
                        "flex h-[2.35rem] w-[2.35rem] shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                        isHovered || isActive
                          ? "bg-brand/10 text-brand"
                          : "bg-panel-muted text-copy-muted group-hover/link:bg-brand/5 group-hover/link:text-brand/80",
                      )}
                    >
                      <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={2} />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span
                      className={cn(
                        "block text-[0.92rem] font-bold tracking-[-0.01em] transition-colors duration-200",
                        isActive || isHovered ? "text-brand" : "text-copy/92",
                      )}
                    >
                      {child.label}
                    </span>
                    {child.subtitle ? (
                      <span className="mt-0.5 block text-[0.8rem] text-copy-muted transition-colors duration-200 group-hover/link:text-copy/80">
                        {child.subtitle}
                      </span>
                    ) : null}
                  </div>
                </Link>
              );
            })}
          </div>

          {allServicesLink ? (
            <div className="mt-4 px-3">
              <Link
                href={allServicesLink.href}
                onClick={(e) => e.currentTarget.blur()}
                className="group/cta flex w-full items-center justify-between rounded-[1rem] bg-panel-muted px-4 py-3.5 transition-all duration-300 hover:bg-white hover:shadow-card hover:ring-1 hover:ring-line/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
              >
                <span className="text-[0.85rem] font-bold text-copy">
                  {allServicesLink.label}
                </span>
                <ArrowRight className="h-4 w-4 text-brand transition-transform duration-300 group-hover/cta:translate-x-1" />
              </Link>
            </div>
          ) : null}
        </div>

        {/* Preview Column */}
        <div className="flex flex-1 flex-col justify-center bg-white/60 p-8">
          {activeHover ? (
            <div
              key={activeHover.href}
              className="animate-in fade-in slide-in-from-right-2 duration-300"
            >
              {(() => {
                const ActiveIcon = serviceIcons[activeHover.href];
                return ActiveIcon ? (
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/5 text-brand shadow-sm">
                    <ActiveIcon className="h-[1.35rem] w-[1.35rem]" strokeWidth={1.8} />
                  </div>
                ) : (
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/5 text-brand shadow-sm">
                    <span className="text-[1.35rem] leading-none font-bold">
                      {activeHover.label.charAt(0)}
                    </span>
                  </div>
                );
              })()}
              <h3 className="mb-3 text-[1.1rem] font-bold text-copy">
                {activeHover.label}
              </h3>
              <p className="text-[0.92rem] leading-relaxed text-copy-muted">
                {activeHover.description}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function DesktopNavigation({
  currentPathname,
  isLight = false,
  items,
}: {
  currentPathname: string;
  isLight?: boolean;
  items: readonly NavigationItem[];
}) {
  return items.map((item) => {
    const isActive = isNavigationActive(currentPathname, item);

    if (!item.children?.length) {
      return (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            "relative rounded-full px-3.5 py-2.5 text-sm font-semibold tracking-[-0.01em] transition duration-300 ease-out after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:origin-center after:scale-x-0 after:rounded-full after:transition-transform after:duration-300 after:ease-out focus-visible:ring-2",
            isLight
              ? "text-white/82 after:bg-white/78 hover:text-white focus-visible:ring-white/30"
              : "text-copy/88 after:bg-brand hover:text-brand focus-visible:ring-brand/30",
            isActive &&
              (isLight
                ? "text-white after:scale-x-100"
                : "text-brand after:scale-x-100"),
          )}
        >
          {item.label}
        </Link>
      );
    }

    return (
      <div key={item.href} className="group relative">
        <Link
          href={item.href}
          onClick={(e) => e.currentTarget.blur()}
          aria-current={isActive ? "page" : undefined}
          onKeyDown={(e) => {
            if (e.key === "Escape") (e.currentTarget as HTMLElement).blur();
          }}
          className={cn(
            "relative inline-flex items-center gap-1 rounded-full px-3.5 py-2.5 text-sm font-semibold tracking-[-0.01em] transition duration-300 ease-out after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:origin-center after:scale-x-0 after:rounded-full after:transition-transform after:duration-300 after:ease-out focus-visible:ring-2",
            isLight
              ? "text-white/82 after:bg-white/78 hover:text-white focus-visible:ring-white/30"
              : "text-copy/88 after:bg-brand hover:text-brand focus-visible:ring-brand/30",
            isActive &&
              (isLight
                ? "text-white after:scale-x-100"
                : "text-brand after:scale-x-100"),
          )}
        >
          {item.label}
          <Chevron
            className={cn(
              "h-3.5 w-3.5",
              isLight
                ? "text-white/62 group-hover:text-white group-focus-within:text-white"
                : "text-copy-muted group-hover:text-brand group-focus-within:text-brand",
            )}
          />
        </Link>

        {/* Transparent bridge that keeps the group hovered while cursor crosses the gap between trigger and panel */}
        <div aria-hidden="true" className="absolute inset-x-0 top-full h-3" />

        <DesktopDropdownPanel item={item} currentPathname={currentPathname} />
      </div>
    );
  });
}

function MobileNavigation({
  currentPathname,
  isServicesOpen,
  items,
  onNavigate,
  onToggleServices,
}: {
  currentPathname: string;
  isServicesOpen: boolean;
  items: readonly NavigationItem[];
  onNavigate: () => void;
  onToggleServices: () => void;
}) {
  return items.map((item) => {
    const isActive = isNavigationActive(currentPathname, item);

    if (!item.children?.length) {
      return (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            "rounded-[1.1rem] px-3 py-2.5 text-sm font-semibold tracking-[-0.01em] text-copy/92 transition duration-300 ease-out hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30",
            isActive && "text-brand",
          )}
        >
          {item.label}
        </Link>
      );
    }

    return (
      <div key={item.href} className="rounded-[1.1rem]">
        <div className="flex items-center gap-2">
          <Link
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "min-w-0 flex-1 rounded-[1.1rem] px-3 py-2.5 text-sm font-semibold tracking-[-0.01em] text-copy/92 transition duration-300 ease-out hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30",
              isActive && "text-brand",
            )}
          >
            {item.label}
          </Link>

          <button
            type="button"
            aria-controls="mobile-services-navigation"
            aria-expanded={isServicesOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line/85 bg-panel text-copy transition duration-300 ease-out hover:border-brand/30 hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30"
            onClick={onToggleServices}
          >
            <span className="sr-only">Abrir submenu de serviços</span>
            <Chevron open={isServicesOpen} />
          </button>
        </div>

        <div
          id="mobile-services-navigation"
          className={cn(
            "grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out",
            isServicesOpen
              ? "mt-2 grid-rows-[1fr] opacity-100"
              : "mt-0 grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div className="ml-4 space-y-1 border-l border-line/70 pl-4">
              {item.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={onNavigate}
                  className={cn(
                    "block rounded-[1rem] px-3 py-2 text-sm text-copy-muted transition duration-300 ease-out hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30",
                    currentPathname === child.href && "text-brand",
                  )}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  });
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const hasDarkHero =
    isHomePage || pathname === "/quem-somos" || pathname === "/contato";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(
    pathname.startsWith("/servicos"),
  );
  const isTopState = !isScrolled;
  const isOverlay = hasDarkHero && isTopState;
  const isTransparentTop = isTopState && isOverlay;

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 12);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={cn(
        "relative transition duration-300 ease-out",
        isTransparentTop
          ? "bg-transparent shadow-none"
          : isTopState
            ? "bg-[rgba(250,250,248,0.82)] shadow-[0_14px_34px_-30px_rgba(29,64,74,0.16)] backdrop-blur-md"
            : "bg-[rgba(250,250,248,0.94)] shadow-[0_18px_38px_-30px_rgba(29,64,74,0.24)] backdrop-blur-md",
      )}
    >
      {isOverlay ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,32,38,0.58)_0%,rgba(13,32,38,0.28)_52%,rgba(13,32,38,0)_100%)]"
        />
      ) : null}

      <Container
        className={cn(
          "relative py-3.5 lg:py-4",
          isHomePage && "lg:py-[1.08rem]",
        )}
      >
        <div className="flex items-center justify-between gap-5 xl:gap-7">
          <div
            className={cn(
              isOverlay && "drop-shadow-[0_6px_16px_rgba(0,0,0,0.38)]",
            )}
          >
            <HeaderBrand isLight={isOverlay} />
          </div>

          <nav
            aria-label="Navegação principal"
            className={cn(
              "hidden items-center gap-1.5 lg:flex xl:gap-2.5",
              isOverlay && "drop-shadow-[0_10px_24px_rgba(0,0,0,0.32)]",
            )}
          >
            <DesktopNavigation
              currentPathname={pathname}
              isLight={isOverlay}
              items={desktopNavigation}
            />
          </nav>

          <div
            className={cn(
              "hidden items-center gap-4 lg:flex xl:gap-5",
              isOverlay && "drop-shadow-[0_10px_24px_rgba(0,0,0,0.28)]",
            )}
          >
            <Link
              href={siteContact.phoneHref}
              aria-label={`${siteContact.availability}: ${siteContact.phoneDisplay}`}
              className={cn(
                "hidden items-center gap-2 rounded-full border px-3.5 py-2 text-[0.72rem] font-bold uppercase leading-none tracking-[0.14em] transition duration-300 ease-out xl:inline-flex",
                isOverlay
                  ? "border-white/16 bg-white/[0.08] text-white/82 hover:border-white/28 hover:bg-white/[0.13] hover:text-white focus-visible:ring-2 focus-visible:ring-white/30"
                  : "border-line/80 bg-white/58 text-copy/76 hover:border-brand/24 hover:bg-white/82 hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/30",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isOverlay ? "bg-[#8ed9cf]" : "bg-brand",
                )}
              />
              {headerAvailabilityLabel}
            </Link>
            <Button
              href="/contato"
              variant={isOverlay ? "secondary" : "primary"}
              className={cn(
                "whitespace-nowrap px-[1.125rem] xl:px-5",
                isOverlay
                  ? "border-white/12 bg-white/[0.14] text-white shadow-[0_18px_36px_-26px_rgba(0,0,0,0.42)] before:bg-[linear-gradient(135deg,rgba(255,255,255,0.26),rgba(255,255,255,0.04)_78%)] hover:border-white/24 hover:bg-white/[0.2] hover:text-white focus-visible:ring-white/45 focus-visible:ring-offset-0"
                  : "shadow-[0_18px_34px_-24px_rgba(35,123,137,0.26)]",
              )}
            >
              {headerCtaLabel}
            </Button>
          </div>

          <button
            type="button"
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={
              isMenuOpen ? "Fechar menu principal" : "Abrir menu principal"
            }
            className={cn(
              "inline-flex h-12 w-12 items-center justify-center rounded-full border transition duration-300 ease-out focus-visible:ring-2 lg:hidden",
              isOverlay
                ? "border-white/18 bg-white/[0.08] text-white shadow-[0_20px_42px_-28px_rgba(0,0,0,0.4)] hover:border-white/30 hover:bg-white/[0.14] hover:text-white focus-visible:ring-white/30"
                : "border-line/85 bg-white text-copy hover:border-brand/30 hover:text-brand focus-visible:ring-brand/30",
            )}
            onClick={() => {
              setIsMenuOpen((current) => {
                const nextValue = !current;

                if (nextValue && pathname.startsWith("/servicos")) {
                  setIsServicesOpen(true);
                }

                return nextValue;
              });
            }}
          >
            <span className="sr-only">Menu</span>
            <span className="relative flex h-4 w-5 flex-col justify-between">
              <span
                className={cn(
                  "block h-0.5 w-full rounded-full bg-current transition duration-200 ease-out",
                  isMenuOpen && "translate-y-[7px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-full rounded-full bg-current transition duration-200 ease-out",
                  isMenuOpen && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-full rounded-full bg-current transition duration-200 ease-out",
                  isMenuOpen && "-translate-y-[7px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>

        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden",
            isMenuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div
              id="mobile-navigation"
              className="mt-4 max-h-[calc(100svh-var(--header-offset)-1rem)] overflow-y-auto overscroll-contain rounded-[1.45rem] border border-line/85 bg-white p-4 shadow-card sm:rounded-soft-lg"
            >
              <nav
                aria-label="Navegação principal móvel"
                className="flex flex-col gap-2"
              >
                <MobileNavigation
                  currentPathname={pathname}
                  isServicesOpen={isServicesOpen}
                  items={primaryNavigation}
                  onNavigate={() => setIsMenuOpen(false)}
                  onToggleServices={() =>
                    setIsServicesOpen((current) => !current)
                  }
                />
              </nav>

              <div className="mt-5 space-y-4 border-t border-line/80 pt-4">
                <p className="flex items-center gap-2 text-[0.76rem] font-bold uppercase tracking-[0.14em] text-copy-muted">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-brand"
                  />
                  {headerAvailabilityLabel}
                </p>
                <Button
                  href="/contato"
                  className="w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {headerCtaLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
