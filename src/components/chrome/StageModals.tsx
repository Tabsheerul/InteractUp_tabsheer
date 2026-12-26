import { useEffect, useState } from 'react';
import { Handshake, ShieldCheck, Trophy, X } from 'lucide-react';
import { toast } from 'sonner';
import { COMPETITIONS, EXTERNAL_LINKS } from '../../data/interactupData';
import { CompetitionStatusBadge, VectorIcon, type IconToken } from './VectorIcons';

interface CompetitionsModalProps {
  open: boolean;
  onClose: () => void;
}

export function CompetitionsModal({ open, onClose }: CompetitionsModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Active Competitions & Showcases"
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[86vh] overflow-y-auto iu-card rounded-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b iu-hairline">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-[var(--accent-amber)] shrink-0" aria-hidden="true" />
              <span>Active Competitions &amp; Showcases</span>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Browse active public speaking showcases, debate tournaments, and wellness socials
              inside the InteractUp ecosystem.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full border iu-hairline flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b iu-hairline text-xs font-semibold text-[var(--text-muted)]">
                <th className="py-3 pr-4">Competition / Event Title</th>
                <th className="py-3 pr-4 whitespace-nowrap">Status</th>
                <th className="py-3 pr-4">Details & Soft Skill Focus</th>
                <th className="py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y iu-hairline text-sm">
              {COMPETITIONS.map((comp) => (
                <tr key={comp.id} className="align-top">
                  <td className="py-4 pr-4 font-display font-bold min-w-[200px]">{comp.title}</td>
                  <td className="py-4 pr-4 whitespace-nowrap text-xs font-semibold text-[var(--accent-amber)]">
                    <CompetitionStatusBadge status={comp.status} isHot={comp.isHot} />
                  </td>
                  <td className="py-4 pr-4 text-xs text-[var(--text-secondary)] leading-relaxed min-w-[260px]">
                    {comp.details}
                  </td>
                  <td className="py-4 text-right whitespace-nowrap">
                    <a
                      href={comp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-3.5 py-2 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold hover:opacity-90"
                    >
                      Quick Apply
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

interface CollaborateModalProps {
  open: boolean;
  onClose: () => void;
  defaultTrack?: string;
}

export function CollaborateModal({ open, onClose, defaultTrack }: CollaborateModalProps) {
  const options: { title: string; desc: string; icon: IconToken }[] = [
    {
      title: 'College Collaboration / Campus Chapter',
      desc: 'Host Immersion programs, speaking/casing cohorts & launch InteractUp on campus',
      icon: 'landmark',
    },
    {
      title: 'Pan-India Live Project & Field Audits',
      desc: 'Mystery Audits, Fixed Asset Audits, Stock Audits & pan-India field research',
      icon: 'briefcase',
    },
    {
      title: 'Branded Competition & Youth Awareness',
      desc: 'End-to-end flagship competitions & authentic campus branding across India',
      icon: 'trophy',
    },
  ];
  const [selected, setSelected] = useState(defaultTrack || options[0].title);

  useEffect(() => {
    if (open) {
      setSelected(defaultTrack || options[0].title);
    }
  }, [open, defaultTrack]);

  if (!open) return null;

  const openWhatsApp = (optionTitle: string) => {
    const text = encodeURIComponent(`Hello InteractUp Team! I would like to connect regarding: ${optionTitle}`);
    window.open(`${EXTERNAL_LINKS.whatsappDirect}?text=${text}`, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Collaborate With InteractUp"
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl iu-card rounded-2xl p-6 sm:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-3 border-b iu-hairline">
          <div>
            <h3 className="font-display text-xl font-extrabold flex items-center gap-2.5">
              <Handshake className="w-5 h-5 text-[var(--accent-violet)] shrink-0" aria-hidden="true" />
              <span>Collaborate With InteractUp</span>
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Choose how your college or organization would like to partner with InteractUp&apos;s
              pan-India network (6,000+ members across 45+ campuses):
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full border iu-hairline flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {options.map((opt) => (
            <button
              key={opt.title}
              type="button"
              onClick={() => {
                setSelected(opt.title);
                openWhatsApp(opt.title);
              }}
              className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 ${
                selected === opt.title
                  ? 'border-[var(--accent-violet)] bg-[var(--bg-subtle)]'
                  : 'iu-hairline hover:border-[var(--border-strong)]'
              }`}
            >
              <span className="w-9 h-9 rounded-lg bg-[var(--bg-elevated)] border iu-hairline flex items-center justify-center text-[var(--accent-violet)] shrink-0 mt-0.5">
                <VectorIcon name={opt.icon} className="w-4 h-4" />
              </span>
              <div>
                <div className="font-display font-bold text-sm">{opt.title}</div>
                <p className="text-xs text-[var(--text-secondary)] mt-1">{opt.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface TeamLoginModalProps {
  open: boolean;
  onClose: () => void;
}

export function TeamLoginModal({ open, onClose }: TeamLoginModalProps) {
  const [id, setId] = useState('');
  const [pass, setPass] = useState('');

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id.trim() || !pass.trim()) {
      toast.error('Please enter your credentials.');
      return;
    }
    toast.info('Team Login is restricted to National Core Committee members.');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Team Login"
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md iu-card rounded-2xl p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b iu-hairline pb-3">
          <div className="flex items-center gap-2 font-display font-bold text-lg">
            <ShieldCheck className="w-5 h-5 text-[var(--accent-violet)]" />
            Team Login
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-full border iu-hairline"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="Committee ID"
            className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-primary)] border iu-hairline text-sm"
          />
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Access Passcode"
            className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-primary)] border iu-hairline text-sm"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
          >
            Team Login
          </button>
        </form>
      </div>
    </div>
  );
}
