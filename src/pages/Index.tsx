import { useSeoMeta } from '@unhead/react';
import { Music, Zap, ExternalLink, Radio, Github } from 'lucide-react';
import { nip19 } from 'nostr-tools';
import { useArtistFeed } from '@/hooks/useArtistFeed';
import { useAuthor } from '@/hooks/useAuthor';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';

// ─── Artist Configuration ────────────────────────────────────────────────────
// Replace ARTIST_NPUB with the real npub once available.
const ARTIST_NPUB: string | null = null; // e.g. 'npub1...'
const ARTIST_PUBKEY: string | undefined = ARTIST_NPUB
  ? (() => {
      try {
        const decoded = nip19.decode(ARTIST_NPUB);
        if (decoded.type === 'npub') return decoded.data;
      } catch {}
      return undefined;
    })()
  : undefined;

const ARTIST_NAME = 'Becoming Orange';
const ARTIST_TAGLINE = 'Singer-Songwriter · Gitarre · Geschichten in Tönen';
const ARTIST_BIO = `Musik entsteht, wenn man aufhört, sie zu suchen – und einfach spielt.

Becoming Orange ist ein Projekt, das gerade erst beginnt. Noch keine fertigen Songs, aber eine klare Richtung: authentische, akustische Musik, die etwas zu erzählen hat. Singer-Songwriter in der ureigensten Form – eine Stimme, eine Gitarre, ein Moment.

Bleib dabei, während etwas entsteht.`;

const LINKS = {
  nostr: ARTIST_NPUB ? `https://primal.net/p/${ARTIST_NPUB}` : null,
  wavlake: null,   // z.B. 'https://wavlake.com/becoming-orange'
  fountain: null,  // z.B. 'https://fountain.fm/...'
};
// ─────────────────────────────────────────────────────────────────────────────

function formatDate(unixTs: number): string {
  return new Date(unixTs * 1000).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function truncate(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trimEnd() + '…';
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-end overflow-hidden isolate">
      {/* Background image */}
      <img
        src="/hero-guitar.jpeg"
        alt="Becoming Orange – Westerngitarre"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      {/* Dark gradient overlay */}
      <div className="hero-overlay absolute inset-0 -z-10" />

      {/* Floating guitar logo */}
      <div className="absolute top-12 right-8 md:top-16 md:right-16 w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden orange-glow animate-float border-2 border-orange-400/40">
        <img
          src="/logo-guitar.jpeg"
          alt="Becoming Orange Logo"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Hero text */}
      <div className="relative z-10 text-center px-6 pb-24 md:pb-32 max-w-4xl mx-auto">
        <div className="animate-fade-in-up">
          <p className="text-orange-400 font-sans text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Singer-Songwriter
          </p>
        </div>

        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold mb-6 animate-fade-in-up-delay-1 leading-none">
          <span className="shimmer-text">Becoming</span>
          <br />
          <span className="text-white/95">Orange</span>
        </h1>

        <p className="text-stone-300/90 font-sans text-lg md:text-xl max-w-xl mx-auto animate-fade-in-up-delay-2 leading-relaxed">
          {ARTIST_TAGLINE}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-10 animate-fade-in-up-delay-3">
          {LINKS.nostr && (
            <a
              href={LINKS.nostr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-400 text-white font-sans font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30"
            >
              <Radio className="w-4 h-4" />
              Auf Nostr folgen
            </a>
          )}
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 hover:border-orange-400/60 text-white/90 hover:text-orange-300 font-sans font-semibold text-sm transition-all duration-300 hover:scale-105 backdrop-blur-sm"
          >
            Mehr erfahren ↓
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-orange-400 animate-float" />
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 wood-texture">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden orange-glow">
              <img
                src="/logo-guitar.jpeg"
                alt="Becoming Orange"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-orange-500/20 blur-2xl" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-amber-400/20 blur-xl" />
          </div>

          {/* Text */}
          <div>
            <p className="text-orange-500 font-sans text-sm tracking-[0.3em] uppercase mb-3 font-medium">
              Über mich
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Wer steckt
              <br />
              dahinter?
            </h2>
            <div className="space-y-4 text-muted-foreground font-sans leading-relaxed">
              {ARTIST_BIO.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Value4Value badge */}
            <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30">
              <Zap className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-sans text-orange-600 dark:text-orange-400 font-medium">
                Value for Value – unterstütze direkt via Nostr Zap ⚡
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MusicSection() {
  return (
    <section id="music" className="py-24 md:py-32 bg-card/60">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-orange-500 font-sans text-sm tracking-[0.3em] uppercase mb-3 font-medium">
            Musik
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Songs & Releases
          </h2>
          <p className="text-muted-foreground font-sans max-w-xl mx-auto">
            Noch keine fertigen Aufnahmen – aber das ändert sich bald.
            Wenn es soweit ist, findest du die Musik hier und auf Plattformen wie Wavlake & Fountain.
          </p>
        </div>

        {/* Coming soon card */}
        <div className="relative rounded-2xl border border-dashed border-orange-400/40 p-12 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-400/5" />
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-orange-500/15 flex items-center justify-center mx-auto mb-6">
              <Music className="w-8 h-8 text-orange-500" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
              Etwas entsteht gerade...
            </h3>
            <p className="text-muted-foreground font-sans mb-6 max-w-sm mx-auto">
              Die ersten Songs sind in Arbeit. Folge mir auf Nostr, um als Erstes dabei zu sein.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {LINKS.wavlake && (
                <a
                  href={LINKS.wavlake}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-400 text-white text-sm font-semibold font-sans transition-all hover:scale-105"
                >
                  <ExternalLink className="w-4 h-4" />
                  Wavlake
                </a>
              )}
              {LINKS.fountain && (
                <a
                  href={LINKS.fountain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-orange-400/50 hover:border-orange-400 text-orange-600 dark:text-orange-400 text-sm font-semibold font-sans transition-all hover:scale-105"
                >
                  <Radio className="w-4 h-4" />
                  Fountain
                </a>
              )}
              {!LINKS.wavlake && !LINKS.fountain && (
                <Badge variant="secondary" className="text-muted-foreground">
                  Links folgen bald
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NostrFeedSection() {
  const { data: feedEvents, isLoading } = useArtistFeed(ARTIST_PUBKEY, 6);

  if (!ARTIST_PUBKEY) {
    return (
      <section id="nostr" className="py-24 md:py-32 wood-texture">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-sans text-sm tracking-[0.3em] uppercase mb-3 font-medium">
              Nostr
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Direkter Draht
            </h2>
            <p className="text-muted-foreground font-sans max-w-xl mx-auto">
              Nostr-Account wird bald verknüpft. Dann erscheinen hier die neuesten Posts direkt aus dem dezentralen Netz.
            </p>
          </div>
          <div className="rounded-2xl border border-dashed border-orange-400/30 p-12 text-center">
            <Radio className="w-12 h-12 text-orange-400/50 mx-auto mb-4" />
            <p className="text-muted-foreground font-sans">Nostr-Feed erscheint hier</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="nostr" className="py-24 md:py-32 wood-texture">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-orange-500 font-sans text-sm tracking-[0.3em] uppercase mb-3 font-medium">
            Nostr
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Direkter Draht
          </h2>
          <p className="text-muted-foreground font-sans max-w-xl mx-auto">
            Dezentral, zensurresistent, direkt. Meine Gedanken ungefiltert.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-5">
                <Skeleton className="h-3 w-20 mb-3" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-4/5 mb-2" />
                <Skeleton className="h-4 w-3/5" />
              </div>
            ))}

          {!isLoading && feedEvents && feedEvents.length === 0 && (
            <div className="col-span-full text-center py-8 text-muted-foreground font-sans">
              Noch keine Posts gefunden.
            </div>
          )}

          {!isLoading &&
            feedEvents?.map((event) => (
              <a
                key={event.id}
                href={`https://primal.net/e/${nip19.noteEncode(event.id)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-border bg-card hover:border-orange-400/60 hover:bg-orange-500/5 p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-md"
              >
                <p className="text-xs text-muted-foreground font-sans mb-3 tabular-nums">
                  {formatDate(event.created_at)}
                </p>
                <p className="text-sm font-sans text-foreground leading-relaxed whitespace-pre-wrap">
                  {truncate(event.content, 180)}
                </p>
                <div className="flex items-center gap-1 mt-3 text-orange-500/70 group-hover:text-orange-500 transition-colors">
                  <ExternalLink className="w-3 h-3" />
                  <span className="text-xs font-sans">Auf Nostr lesen</span>
                </div>
              </a>
            ))}
        </div>

        {LINKS.nostr && (
          <div className="text-center mt-10">
            <a
              href={LINKS.nostr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-400 text-white font-sans font-semibold text-sm transition-all hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30"
            >
              <Radio className="w-4 h-4" />
              Auf Nostr folgen
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function ZapSection() {
  return (
    <section id="support" className="py-24 md:py-32 bg-gradient-to-b from-card/60 to-background relative overflow-hidden isolate">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-orange-500/10 blur-3xl" />
      </div>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-orange-500/15 border border-orange-500/30 flex items-center justify-center mx-auto mb-8">
          <Zap className="w-10 h-10 text-orange-500" />
        </div>
        <p className="text-orange-500 font-sans text-sm tracking-[0.3em] uppercase mb-3 font-medium">
          Value for Value
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
          Unterstütze die Musik
        </h2>
        <p className="text-muted-foreground font-sans text-lg leading-relaxed mb-8 max-w-xl mx-auto">
          Kein Streaming-Abo, kein Mittelsmann. Wenn dir die Musik etwas bedeutet,
          kannst du direkt via Nostr Zap ⚡ unterstützen – so viel oder so wenig du möchtest.
          Das ist Value for Value.
        </p>

        {ARTIST_NPUB ? (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-card border border-orange-400/30">
              <Zap className="w-5 h-5 text-orange-500 shrink-0" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground font-sans mb-0.5">Nostr Pubkey</p>
                <p className="text-sm font-mono text-foreground break-all">{ARTIST_NPUB}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-sans">
              Einfach in deinem Nostr-Client suchen oder obigen Schlüssel verwenden.
            </p>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-orange-500/10 border border-orange-400/30">
            <Zap className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-sans text-orange-600 dark:text-orange-400">
              Zap-Adresse folgt mit Nostr-Integration
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border wood-texture">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <img src="/logo-guitar.jpeg" alt="Becoming Orange" className="w-full h-full object-cover" />
            </div>
            <span className="font-serif font-bold text-foreground">Becoming Orange</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm font-sans text-muted-foreground">
            {LINKS.nostr && (
              <a href={LINKS.nostr} target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors flex items-center gap-1">
                <Radio className="w-3.5 h-3.5" />
                Nostr
              </a>
            )}
            {LINKS.wavlake && (
              <a href={LINKS.wavlake} target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors flex items-center gap-1">
                <Music className="w-3.5 h-3.5" />
                Wavlake
              </a>
            )}
            {LINKS.fountain && (
              <a href={LINKS.fountain} target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors flex items-center gap-1">
                <Radio className="w-3.5 h-3.5" />
                Fountain
              </a>
            )}
          </div>

          {/* Credits */}
          <div className="text-xs text-muted-foreground font-sans text-center md:text-right">
            <p>© {currentYear} Becoming Orange</p>
            <p className="mt-1">
              <a
                href="https://shakespeare.diy"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-500 transition-colors"
              >
                Vibed with Shakespeare ✦
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

const Index = () => {
  useSeoMeta({
    title: 'Becoming Orange – Singer-Songwriter',
    description:
      'Becoming Orange – authentische akustische Musik, Singer-Songwriter mit Gitarre. Nostr-native, Value for Value.',
  });

  return (
    <div className="min-h-screen bg-background font-sans">
      <HeroSection />
      <AboutSection />
      <MusicSection />
      <NostrFeedSection />
      <ZapSection />
      <Footer />
    </div>
  );
};

export default Index;
