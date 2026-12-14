import React, { useMemo, useState } from 'react';
import { Share2, Copy, Check, Mail, MessageCircle, Linkedin, ExternalLink } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

type CopyState = 'idle' | 'copied' | 'failed';

const copyToClipboard = async (value: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall through to the textarea fallback below.
  }

  try {
    const field = document.createElement('textarea');
    field.value = value;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(field);
    return ok;
  } catch {
    return false;
  }
};

interface ShareButtonProps {
  className?: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({ className }) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>('idle');

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return window.location.href;
  }, [open]);

  const handleCopy = async () => {
    const ok = await copyToClipboard(shareUrl);
    setCopyState(ok ? 'copied' : 'failed');
    if (ok) {
      window.setTimeout(() => setCopyState('idle'), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({ title: t('share.title'), url: shareUrl });
    } catch {
      // User dismissed the native sheet; no action required.
    }
  };

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(t('share.emailSubject'));

  const shareTargets = [
    {
      key: 'whatsapp',
      label: t('share.whatsapp'),
      icon: MessageCircle,
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      key: 'linkedin',
      label: t('share.linkedin'),
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      key: 'email',
      label: t('share.email'),
      icon: Mail,
      href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={t('share.button')}
          className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white ${
            className ?? ''
          }`}
        >
          <Share2 className="h-4 w-4" />
          <span className="hidden sm:inline">{t('share.button')}</span>
        </button>
      </DialogTrigger>

      <DialogContent className="border-white/10 bg-[#0F1F35] text-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-white">{t('share.title')}</DialogTitle>
          <DialogDescription className="text-gray-400">
            {t('share.description')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm text-gray-400" htmlFor="share-url">
              {t('share.linkLabel')}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                id="share-url"
                readOnly
                value={shareUrl}
                onFocus={(event) => event.currentTarget.select()}
                className="border-white/10 bg-[#0A1628] text-white"
              />
              <Button
                type="button"
                onClick={handleCopy}
                className="shrink-0 bg-[#C9A84C] font-semibold text-[#0A1628] hover:bg-[#E8D48B]"
              >
                {copyState === 'copied' ? (
                  <Check className="me-2 h-4 w-4" />
                ) : (
                  <Copy className="me-2 h-4 w-4" />
                )}
                {copyState === 'copied' ? t('share.copied') : t('share.copy')}
              </Button>
            </div>
            <p
              className={`min-h-4 text-xs ${
                copyState === 'failed' ? 'text-red-400' : 'text-green-400'
              }`}
              role="status"
            >
              {copyState === 'failed' ? t('share.copyFailed') : ''}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {shareTargets.map((target) => {
              const Icon = target.icon;
              return (
                <a
                  key={target.key}
                  href={target.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm text-gray-300 transition-colors hover:border-[#C9A84C]/40 hover:text-white"
                >
                  <Icon className="h-4 w-4 text-[#C9A84C]" />
                  {target.label}
                </a>
              );
            })}

            {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm text-gray-300 transition-colors hover:border-[#C9A84C]/40 hover:text-white"
              >
                <ExternalLink className="h-4 w-4 text-[#C9A84C]" />
                {t('share.native')}
              </button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareButton;