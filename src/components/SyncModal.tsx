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
  Sparkles,
  KeyRound,
} from 'lucide-react';
import QRCode from 'qrcode';
import { UserMasteryState } from '../data/types';
import {
  syncService,
  SyncStatus,
  encodeSyncCode,
  decodeSyncCode,
} from '../services/syncService';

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
  const [syncIdInput, setSyncIdInput] = useState('');
  const [offlineInput, setOfflineInput] = useState('');
  const [showOfflineImport, setShowOfflineImport] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() => syncService.getStatus());
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [pendingAction, setPendingAction] = useState<'create' | 'connect' | 'backup' | 'pull' | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    return syncService.subscribe((status) => {
      setSyncStatus(status);
    });
  }, []);

  const currentSyncId = syncStatus.account;

  useEffect(() => {
    if (currentSyncId) {
      setSyncIdInput(currentSyncId);
    }
  }, [currentSyncId]);

  const directUrl = useMemo(() => {
    if (!currentSyncId || typeof window === 'undefined') return '';
    const base = window.location.origin + window.location.pathname;
    return `${base}?syncId=${encodeURIComponent(currentSyncId)}&sync=pull`;
  }, [currentSyncId]);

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

  const handleCreateRoom = async () => {
    setPendingAction('create');
    setNotice(null);
    const res = await syncService.createCloudRoom(state);
    setPendingAction(null);
    if (res.ok && res.syncId) {
      setNotice({ type: 'ok', text: '已创建云端同步并上传当前进度，另一设备粘贴同步码或扫码即可恢复' });
    } else {
      setNotice({ type: 'err', text: res.error || '创建失败，请检查网络或使用下方离线口令' });
    }
  };

  const handleConnectAndPull = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = syncIdInput.trim();
    if (!id) {
      setNotice({ type: 'err', text: '请先粘贴其他设备生成的云端同步码' });
      return;
    }
    setPendingAction('connect');
    setNotice(null);
    const res = await syncService.pullFromCloud(id);
    setPendingAction(null);
    if (res.ok && res.found && res.state) {
      syncService.setSyncId(id);
      onImportState(res.state as UserMasteryState);
      setNotice({ type: 'ok', text: '已连接并同步云端最新进度' });
    } else if (res.ok && !res.found) {
      setNotice({ type: 'err', text: '云端未找到该同步码，请确认粘贴完整（或先在原设备点击“一键创建”）' });
    } else {
      setNotice({ type: 'err', text: res.error || '连接失败，请检查网络或使用离线口令' });
    }
  };

  const handleUnbind = () => {
    syncService.unbind();
    setSyncIdInput('');
    setNotice({ type: 'ok', text: '已解绑云端同步码（本地进度已保留）' });
  };

  const handleBackup = async () => {
    if (!currentSyncId) {
      setNotice({ type: 'err', text: '请先创建或绑定云端同步码' });
      return;
    }
    setPendingAction('backup');
    setNotice(null);
    const res = await syncService.pushToCloud(state, true);
    setPendingAction(null);
    if (res.ok) {
      setNotice({ type: 'ok', text: '背诵与做题记录已校验写入云端' });
    } else {
      setNotice({ type: 'err', text: res.error || '备份失败，请检查网络' });
    }
  };

  const handlePull = async () => {
    if (!currentSyncId) {
      setNotice({ type: 'err', text: '请先创建或绑定云端同步码' });
      return;
    }
    setPendingAction('pull');
    setNotice(null);
    const res = await syncService.pullFromCloud();
    setPendingAction(null);
    if (res.ok) {
      if (res.found && res.state) {
        onImportState(res.state as UserMasteryState);
        setNotice({ type: 'ok', text: '已从云端拉取最新记录并同步到本地' });
      } else {
        setNotice({ type: 'err', text: '云端未找到该同步码的存档，可先点击“上传备份”' });
      }
    } else {
      setNotice({ type: 'err', text: res.error || '拉取失败，请检查网络' });
    }
  };

  const handleCopyId = () => {
    if (!currentSyncId) return;
    navigator.clipboard.writeText(currentSyncId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleCopyLink = () => {
    if (!directUrl) return;
    navigator.clipboard.writeText(directUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyOfflineCode = () => {
    const code = encodeSyncCode(state);
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setNotice({ type: 'ok', text: '已复制离线口令（IF3:…），粘贴到另一设备即可无网络同步' });
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleImportOfflineCode = (e: React.FormEvent) => {
    e.preventDefault();
    const decoded = decodeSyncCode(offlineInput);
    if (!decoded) {
      setNotice({ type: 'err', text: '离线口令格式无效，请完整复制 IF3: 开头的字符串' });
      return;
    }
    onImportState(decoded);
    setOfflineInput('');
    setShowOfflineImport(false);
    setNotice({ type: 'ok', text: '已通过离线口令导入全部背诵与做题记录' });
  };

  const hasQr = Boolean(currentSyncId && qrDataUrl);

  const offlineSection = (
    <div className="pt-3 border-t border-dashed border-[var(--paper-border,rgba(162,142,112,0.35))] space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1 font-semibold text-stone-600 dark:text-stone-400">
          <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
          离线口令（免服务器兜底）
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyOfflineCode}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--paper-border,rgba(162,142,112,0.4))] bg-[var(--paper-inner,#f4eee1)]/70 dark:bg-stone-800/70 hover:bg-white dark:hover:bg-stone-800 text-stone-700 dark:text-stone-200 font-semibold transition-colors cursor-pointer"
          >
            {copiedCode ? (
              <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="w-3 h-3" aria-hidden="true" />
            )}
            <span>{copiedCode ? '已复制口令' : '复制离线口令'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowOfflineImport((v) => !v)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--paper-border,rgba(162,142,112,0.4))] bg-transparent hover:bg-stone-200/50 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-200 font-semibold transition-colors cursor-pointer"
          >
            <span>{showOfflineImport ? '收起导入' : '粘贴导入口令'}</span>
          </button>
        </div>
      </div>

      {showOfflineImport && (
        <form onSubmit={handleImportOfflineCode} className="flex gap-2">
          <input
            type="text"
            value={offlineInput}
            onChange={(e) => setOfflineInput(e.target.value)}
            placeholder="粘贴 IF3:... 离线口令"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 px-3 py-1.5 text-xs font-mono rounded-xl border border-[var(--paper-border,rgba(162,142,112,0.45))] bg-white/70 dark:bg-stone-900/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500"
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-stone-800 dark:bg-sky-600 hover:bg-stone-900 dark:hover:bg-sky-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shrink-0"
          >
            导入
          </button>
        </form>
      )}
    </div>
  );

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
                跨设备同步背诵、收藏与做题进度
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

          {currentSyncId ? (
            <>
              <div className={`grid gap-4 items-stretch ${hasQr ? 'grid-cols-1 sm:grid-cols-[1fr_184px]' : 'grid-cols-1'}`}>
                {/* Left Column */}
                <div className="flex flex-col justify-between gap-3.5 min-w-0">
                  <div className="bg-[var(--paper-inner,#f4eee1)]/80 dark:bg-stone-900/60 border border-[var(--paper-border,rgba(162,142,112,0.3))] rounded-xl px-3 py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      <span
                        title={currentSyncId}
                        className="text-xs font-mono font-bold text-stone-900 dark:text-stone-100 truncate"
                      >
                        {currentSyncId}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={handleCopyId}
                        title="复制云端同步码"
                        aria-label="复制云端同步码"
                        className="w-6 h-6 rounded-md text-stone-500 hover:text-sky-600 dark:text-stone-400 dark:hover:text-sky-300 hover:bg-sky-500/10 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {copiedId ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleUnbind}
                        className="text-[11px] font-medium text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 flex items-center gap-0.5 px-1.5 py-0.5 rounded-md hover:bg-rose-500/10 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3 h-3" aria-hidden="true" />
                        <span>解绑</span>
                      </button>
                    </div>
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

                  {/* Auto Sync Switch Row */}
                  <div className="pt-2 border-t border-dashed border-[var(--paper-border,rgba(162,142,112,0.35))] flex items-center justify-between gap-2 text-xs">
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

              {offlineSection}
            </>
          ) : (
            <div className="space-y-4">
              {/* Primary: One-click create cloud room */}
              <button
                type="button"
                onClick={handleCreateRoom}
                disabled={pendingAction !== null}
                className="w-full py-2.5 px-4 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                {pendingAction === 'create' ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                )}
                <span>一键创建云端同步</span>
              </button>

              {/* Secondary: Connect existing sync code */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-700 dark:text-stone-200">
                  或连接已有云端同步码
                </div>
                <form onSubmit={handleConnectAndPull} className="flex gap-2">
                  <input
                    type="text"
                    name="syncId"
                    aria-label="云端同步码"
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="粘贴其他设备的云端同步码…"
                    value={syncIdInput}
                    onChange={(e) => setSyncIdInput(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs font-mono rounded-xl border border-[var(--paper-border,rgba(162,142,112,0.45))] bg-white/70 dark:bg-stone-900/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 focus:border-sky-500 text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500"
                  />
                  <button
                    type="submit"
                    disabled={pendingAction !== null}
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shrink-0 flex items-center gap-1"
                  >
                    {pendingAction === 'connect' && (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    )}
                    <span>连接并拉取</span>
                  </button>
                </form>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  原服务 textdb.online 已失效，请点击上方按钮重新创建同步码（本地进度不受影响）。
                </p>
              </div>

              <div className="pt-2 border-t border-dashed border-[var(--paper-border,rgba(162,142,112,0.35))] flex items-center justify-between gap-2 text-xs">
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

              {offlineSection}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
};
