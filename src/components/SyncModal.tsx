import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Smartphone,
  Copy,
  Check,
  CheckCircle2,
  QrCode,
  UserCheck,
  LogOut,
  X,
  UploadCloud,
  DownloadCloud,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import QRCode from 'qrcode';
import { UserMasteryState } from '../data/types';
import { syncService, SyncStatus } from '../services/syncService';

interface SyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: UserMasteryState;
  onImportState: (imported: UserMasteryState) => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({
  isOpen,
  onClose,
  state,
  onImportState,
}) => {
  const [accountInput, setAccountInput] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() => syncService.getStatus());
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [pendingAction, setPendingAction] = useState<'backup' | 'pull' | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    return syncService.subscribe((status) => {
      setSyncStatus(status);
    });
  }, []);

  const currentAccount = syncStatus.account;

  useEffect(() => {
    if (currentAccount) {
      setAccountInput(currentAccount);
    }
  }, [currentAccount]);

  const directUrl = useMemo(() => {
    if (!currentAccount) return '';
    if (typeof window === 'undefined') return '';
    const base = window.location.origin + window.location.pathname;
    return `${base}?account=${encodeURIComponent(currentAccount)}&sync=pull`;
  }, [currentAccount]);

  useEffect(() => {
    if (!directUrl) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(directUrl, {
      width: 220,
      margin: 2,
      color: { dark: '#1c1917', light: '#ffffff' },
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error('QR code generation failed:', err));
  }, [directUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBind = (e: React.FormEvent) => {
    e.preventDefault();
    const acc = accountInput.trim();
    if (!acc) {
      setNotice({ type: 'err', text: '请输入简短账号（如英文缩写或姓名拼音）' });
      return;
    }
    syncService.setAccount(acc);
    setNotice({ type: 'ok', text: `账号已绑定为：${acc}` });
  };

  const handleUnbind = () => {
    syncService.setAccount('');
    setAccountInput('');
    setNotice({ type: 'ok', text: '账号已解绑' });
  };

  const handleBackup = async () => {
    if (!currentAccount) {
      setNotice({ type: 'err', text: '请先绑定同步账号' });
      return;
    }
    setPendingAction('backup');
    setNotice(null);
    const res = await syncService.pushToCloud(state);
    setPendingAction(null);
    if (res.ok) {
      setNotice({ type: 'ok', text: '背诵与做题记录已备份到云端' });
    } else {
      setNotice({ type: 'err', text: res.error || '备份失败，请检查网络' });
    }
  };

  const handlePull = async () => {
    if (!currentAccount) {
      setNotice({ type: 'err', text: '请先绑定同步账号' });
      return;
    }
    setPendingAction('pull');
    setNotice(null);
    const res = await syncService.pullFromCloud();
    setPendingAction(null);
    if (res.ok) {
      if (res.found && res.state) {
        onImportState(res.state as UserMasteryState);
        setNotice({ type: 'ok', text: '已从云端拉取最新记录并覆盖到本地' });
      } else {
        setNotice({ type: 'err', text: '云端暂无此账号记录，请先在旧设备上传' });
      }
    } else {
      setNotice({ type: 'err', text: res.error || '拉取失败，请检查网络' });
    }
  };

  const handleCopyLink = () => {
    if (!directUrl) return;
    navigator.clipboard.writeText(directUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const hasQr = Boolean(currentAccount && qrDataUrl);

  const modalNode = (
    <div
      data-portal-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-950/45 dark:bg-black/65 backdrop-blur-sm overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sync-modal-title"
        className={`bg-[var(--paper-surface,#fbf8f1)] dark:bg-[#191815] text-stone-800 dark:text-stone-100 rounded-2xl shadow-2xl border border-[var(--paper-border,rgba(162,142,112,0.4))] w-full max-h-[90vh] overflow-hidden flex flex-col ${
          hasQr ? 'max-w-xl' : 'max-w-md'
        }`}
      >
        {/* Compact Modal Header */}
        <div className="px-5 py-3.5 border-b border-[var(--paper-border,rgba(162,142,112,0.3))] bg-[var(--paper-inner,#f4eee1)]/65 dark:bg-stone-900/50 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-sky-500/12 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300 border border-sky-500/20 flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 id="sync-modal-title" className="font-bold text-stone-900 dark:text-stone-100 text-sm leading-tight">
                云端同步
              </h3>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate mt-0.5">
                跨设备同步背诵与做题进度
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭同步弹窗"
            className="w-7 h-7 rounded-lg text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-stone-200/70 dark:hover:bg-stone-800 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto overscroll-contain space-y-4">
          {notice && (
            <div
              aria-live="polite"
              className={`px-3 py-2.5 rounded-xl text-xs flex items-center gap-2 border ${
                notice.type === 'ok'
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 border-emerald-200/90 dark:border-emerald-800/80'
                  : 'bg-rose-50/90 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 border-rose-200/90 dark:border-rose-800/80'
              }`}
            >
              {notice.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              )}
              <span className="leading-snug">{notice.text}</span>
            </div>
          )}

          {currentAccount ? (
            <div className={`grid gap-4 items-stretch ${hasQr ? 'grid-cols-1 sm:grid-cols-[1fr_184px]' : 'grid-cols-1'}`}>
              {/* Left Column: Account + Actions + Auto-sync */}
              <div className="flex flex-col justify-between gap-3.5 min-w-0">
                {/* Account card */}
                <div className="bg-[var(--paper-inner,#f4eee1)]/80 dark:bg-stone-900/60 border border-[var(--paper-border,rgba(162,142,112,0.3))] rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-bold text-stone-900 dark:text-stone-100 truncate">
                      {currentAccount}
                    </span>
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border border-emerald-500/20 px-1.5 py-0.5 rounded font-semibold shrink-0">
                      已就绪
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleUnbind}
                    className="text-[11px] font-medium text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 flex items-center gap-1 px-1.5 py-1 rounded-md hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                  >
                    <LogOut className="w-3 h-3" aria-hidden="true" />
                    <span>换绑</span>
                  </button>
                </div>

                {/* Primary Actions */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleBackup}
                    disabled={pendingAction !== null}
                    className="py-3 px-2 rounded-xl bg-sky-50/80 dark:bg-sky-950/35 hover:bg-sky-100/80 dark:hover:bg-sky-950/55 disabled:opacity-45 border border-sky-200/90 dark:border-sky-800/70 text-sky-900 dark:text-sky-200 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {pendingAction === 'backup' ? (
                      <Loader2 className="w-5 h-5 text-sky-600 dark:text-sky-400 animate-spin" aria-hidden="true" />
                    ) : (
                      <UploadCloud className="w-5 h-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                    )}
                    <span className="text-xs font-bold">上传备份</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePull}
                    disabled={pendingAction !== null}
                    className="py-3 px-2 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 hover:bg-emerald-100/80 dark:hover:bg-emerald-950/55 disabled:opacity-45 border border-emerald-200/90 dark:border-emerald-800/70 text-emerald-900 dark:text-emerald-200 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {pendingAction === 'pull' ? (
                      <Loader2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-spin" aria-hidden="true" />
                    ) : (
                      <DownloadCloud className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    )}
                    <span className="text-xs font-bold">云端恢复</span>
                  </button>
                </div>

                <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-relaxed">
                  两端输入同一账号即可同步进度，云端备份包含背诵、收藏与单选题作答记录。
                </p>

                {/* Auto Sync Switch Row */}
                <div className="pt-2.5 border-t border-dashed border-[var(--paper-border,rgba(162,142,112,0.35))] flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={syncStatus.autoSyncEnabled}
                      aria-label="自动同步"
                      onClick={() => syncService.setAutoSyncEnabled(!syncStatus.autoSyncEnabled)}
                      className={`relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors cursor-pointer ${
                        syncStatus.autoSyncEnabled
                          ? 'bg-sky-600 dark:bg-sky-500'
                          : 'bg-stone-300 dark:bg-stone-700'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                          syncStatus.autoSyncEnabled ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                    <span className="text-stone-700 dark:text-stone-200 font-medium">自动同步</span>
                  </div>
                  <span className="text-stone-500 dark:text-stone-400 text-[11px] truncate">
                    {syncStatus.statusText}
                  </span>
                </div>
              </div>

              {/* Right Column: QR Code */}
              {hasQr && (
                <div className="bg-[var(--paper-inner,#f4eee1)]/60 dark:bg-stone-900/50 border border-[var(--paper-border,rgba(162,142,112,0.3))] rounded-xl p-3 flex flex-col items-center justify-center gap-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-stone-700 dark:text-stone-200">
                    <QrCode className="w-3.5 h-3.5 text-stone-500 dark:text-stone-400" aria-hidden="true" />
                    <span>扫码同步</span>
                  </div>
                  <img
                    src={qrDataUrl}
                    alt="跨设备同步二维码"
                    width={128}
                    height={128}
                    className="w-32 h-32 rounded-lg border border-stone-200/80 dark:border-stone-700 bg-white p-1.5 shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="w-full flex items-center justify-center gap-1 px-2.5 py-1.5 bg-[var(--paper-surface,#fbf8f1)] dark:bg-stone-800/80 hover:bg-white dark:hover:bg-stone-800 border border-[var(--paper-border,rgba(162,142,112,0.4))] rounded-lg text-[11px] font-semibold text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedLink ? '已复制链接' : '复制直达链接'}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-700 dark:text-stone-200">绑定同步账号</div>
                <form onSubmit={handleBind} className="flex gap-2">
                  <input
                    type="text"
                    name="syncAccount"
                    aria-label="同步账号"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="输入简短账号（如：zsz 或学号）…"
                    value={accountInput}
                    onChange={(e) => setAccountInput(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs rounded-xl border border-[var(--paper-border,rgba(162,142,112,0.45))] bg-white/70 dark:bg-stone-900/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 focus:border-sky-500 text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shrink-0"
                  >
                    绑定
                  </button>
                </form>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  两端输入同一账号即可同步进度
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled
                  className="py-3 px-2 rounded-xl bg-sky-50/50 dark:bg-sky-950/20 opacity-45 border border-sky-200/70 dark:border-sky-800/50 text-sky-900 dark:text-sky-200 flex flex-col items-center justify-center gap-1.5 cursor-not-allowed"
                >
                  <UploadCloud className="w-5 h-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                  <span className="text-xs font-bold">上传备份</span>
                </button>
                <button
                  type="button"
                  disabled
                  className="py-3 px-2 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 opacity-45 border border-emerald-200/70 dark:border-emerald-800/50 text-emerald-900 dark:text-emerald-200 flex flex-col items-center justify-center gap-1.5 cursor-not-allowed"
                >
                  <DownloadCloud className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span className="text-xs font-bold">云端恢复</span>
                </button>
              </div>

              <div className="pt-2.5 border-t border-dashed border-[var(--paper-border,rgba(162,142,112,0.35))] flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={syncStatus.autoSyncEnabled}
                    aria-label="自动同步"
                    onClick={() => syncService.setAutoSyncEnabled(!syncStatus.autoSyncEnabled)}
                    className={`relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors cursor-pointer ${
                      syncStatus.autoSyncEnabled
                        ? 'bg-sky-600 dark:bg-sky-500'
                        : 'bg-stone-300 dark:bg-stone-700'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                        syncStatus.autoSyncEnabled ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                  <span className="text-stone-700 dark:text-stone-200 font-medium">自动同步</span>
                </div>
                <span className="text-stone-500 dark:text-stone-400 text-[11px]">{syncStatus.statusText}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
};
