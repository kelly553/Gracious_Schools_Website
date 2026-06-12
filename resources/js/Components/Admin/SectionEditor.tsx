import { useState } from 'react';
import { FieldLabel, FieldWrap, TextField, TextareaField } from './Field';
import ImageField from './ImageField';

const IMAGE_KEYS = new Set(['background_image', 'side_image', 'image', 'hero_image']);
const TEXTAREA_HINTS = ['body', 'desc', 'description', 'intro', 'subtitle', 'text', 'info_box', 'message', 'overlay_text', 'privacy_text', 'success_message'];

function humanize(key: string): string {
    const cleaned = key.replace(/_resolved_url$/, '').replace(/_/g, ' ');
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function isImageKey(key: string): boolean {
    if (IMAGE_KEYS.has(key)) return true;
    return key.endsWith('_image');
}

function isTextareaKey(key: string, value: string): boolean {
    if (TEXTAREA_HINTS.some((h) => key === h || key.endsWith('_' + h))) return true;
    if ((value ?? '').length > 100 || (value ?? '').includes('\n')) return true;
    return false;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyValue = any;

/**
 * Renders an editor UI for an arbitrary JSON section payload by inspecting
 * each key's value type. Heuristics:
 *   - keys in IMAGE_KEYS or ending in _image  → ImageField
 *   - long strings / textarea hints           → TextareaField
 *   - short strings                           → TextField
 *   - array of strings                        → repeater of TextFields
 *   - array of objects                        → repeater of nested editors
 *   - booleans                                → checkbox
 *   - keys ending in _resolved_url            → skipped (server-injected)
 */
export default function SectionEditor({
    data,
    onChange,
}: {
    data: Record<string, AnyValue>;
    onChange: (next: Record<string, AnyValue>) => void;
}) {
    function set(key: string, value: AnyValue) {
        onChange({ ...data, [key]: value });
    }

    function setImage(key: string, path: string | null, url: string | null) {
        const next = { ...data, [key]: path } as Record<string, AnyValue>;
        const urlKey = key + '_resolved_url';
        if (url) {
            next[urlKey] = url;
        } else {
            delete next[urlKey];
        }
        onChange(next);
    }

    const entries = Object.entries(data).filter(
        ([k]) => !k.endsWith('_resolved_url'),
    );

    return (
        <div>
            {entries.map(([key, value]) => {
                if (isImageKey(key)) {
                    const resolved = (data[key + '_resolved_url'] as string | undefined) ?? null;
                    return (
                        <ImageField
                            key={key}
                            label={humanize(key)}
                            value={(value as string | null) ?? null}
                            resolvedUrl={resolved}
                            onChange={(path, url) => setImage(key, path, url)}
                        />
                    );
                }

                if (typeof value === 'boolean') {
                    return (
                        <FieldWrap key={key}>
                            <label className="flex items-center gap-2 text-sm font-semibold text-navy">
                                <input
                                    type="checkbox"
                                    checked={value}
                                    onChange={(e) => set(key, e.target.checked)}
                                    className="h-4 w-4 rounded border-slate-300 text-brand-sky focus:ring-brand-sky"
                                />
                                {humanize(key)}
                            </label>
                        </FieldWrap>
                    );
                }

                if (Array.isArray(value)) {
                    return (
                        <ArrayField
                            key={key}
                            label={humanize(key)}
                            value={value as AnyValue[]}
                            onChange={(next) => set(key, next as AnyValue)}
                        />
                    );
                }

                if (value && typeof value === 'object') {
                    return (
                        <FieldWrap key={key}>
                            <FieldLabel label={humanize(key)} />
                            <div className="rounded-lg border border-slate-200 bg-slate-50/40 p-3">
                                <SectionEditor
                                    data={value as Record<string, AnyValue>}
                                    onChange={(next) => set(key, next as AnyValue)}
                                />
                            </div>
                        </FieldWrap>
                    );
                }

                const text = value == null ? '' : String(value);
                if (isTextareaKey(key, text)) {
                    return (
                        <TextareaField
                            key={key}
                            label={humanize(key)}
                            value={text}
                            onChange={(v) => set(key, v)}
                        />
                    );
                }

                return (
                    <TextField
                        key={key}
                        label={humanize(key)}
                        value={text}
                        onChange={(v) => set(key, v)}
                    />
                );
            })}
        </div>
    );
}

function ArrayField({
    label,
    value,
    onChange,
}: {
    label: string;
    value: AnyValue[];
    onChange: (next: AnyValue[]) => void;
}) {
    const [openIdx, setOpenIdx] = useState<number | null>(0);
    const sampleItem = value[0];
    const isPrimitiveArray = sampleItem == null || typeof sampleItem !== 'object' || Array.isArray(sampleItem);

    function update(idx: number, next: AnyValue) {
        const copy = [...value];
        copy[idx] = next;
        onChange(copy);
    }
    function remove(idx: number) {
        const copy = value.filter((_, i) => i !== idx);
        onChange(copy);
        if (openIdx === idx) setOpenIdx(null);
    }
    function add() {
        const newItem: AnyValue = isPrimitiveArray
            ? ''
            : sampleItem && typeof sampleItem === 'object'
              ? Object.fromEntries(Object.keys(sampleItem).map((k) => [k, '']))
              : '';
        onChange([...value, newItem]);
        setOpenIdx(value.length);
    }
    function move(idx: number, dir: -1 | 1) {
        const j = idx + dir;
        if (j < 0 || j >= value.length) return;
        const copy = [...value];
        [copy[idx], copy[j]] = [copy[j], copy[idx]];
        onChange(copy);
    }

    return (
        <FieldWrap>
            <FieldLabel label={label} hint={`${value.length} item${value.length === 1 ? '' : 's'}`} />
            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50/40 p-3">
                {value.map((item, idx) => {
                    if (isPrimitiveArray) {
                        return (
                            <div key={idx} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={String(item ?? '')}
                                    onChange={(e) => update(idx, e.target.value)}
                                    className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/30"
                                />
                                <ItemControls idx={idx} total={value.length} onMove={move} onRemove={remove} />
                            </div>
                        );
                    }

                    const isOpen = openIdx === idx;
                    const obj = item as Record<string, AnyValue>;
                    const headline =
                        (typeof obj.title === 'string' && obj.title) ||
                        (typeof obj.label === 'string' && obj.label) ||
                        (typeof obj.month === 'string' && `${obj.month} ${obj.day ?? ''}`) ||
                        `Item ${idx + 1}`;

                    return (
                        <div key={idx} className="rounded-lg border border-slate-200 bg-white">
                            <div className="flex items-center justify-between gap-2 px-3 py-2">
                                <button
                                    type="button"
                                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                                    className="min-w-0 flex-1 truncate text-left text-sm font-semibold text-navy hover:text-brand-sky"
                                >
                                    {isOpen ? '▾' : '▸'} {headline}
                                </button>
                                <ItemControls idx={idx} total={value.length} onMove={move} onRemove={remove} />
                            </div>
                            {isOpen ? (
                                <div className="border-t border-slate-100 p-3">
                                    <SectionEditor
                                        data={obj}
                                        onChange={(next) => update(idx, next as AnyValue)}
                                    />
                                </div>
                            ) : null}
                        </div>
                    );
                })}
                <button
                    type="button"
                    onClick={add}
                    className="w-full rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-600 hover:border-brand-sky hover:text-brand-sky"
                >
                    + Add item
                </button>
            </div>
        </FieldWrap>
    );
}

function ItemControls({
    idx,
    total,
    onMove,
    onRemove,
}: {
    idx: number;
    total: number;
    onMove: (idx: number, dir: -1 | 1) => void;
    onRemove: (idx: number) => void;
}) {
    return (
        <div className="flex shrink-0 items-center gap-1">
            <button
                type="button"
                onClick={() => onMove(idx, -1)}
                disabled={idx === 0}
                className="rounded p-1 text-xs text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                aria-label="Move up"
            >
                ↑
            </button>
            <button
                type="button"
                onClick={() => onMove(idx, 1)}
                disabled={idx === total - 1}
                className="rounded p-1 text-xs text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                aria-label="Move down"
            >
                ↓
            </button>
            <button
                type="button"
                onClick={() => onRemove(idx)}
                className="rounded p-1 text-xs text-red-500 hover:bg-red-50"
                aria-label="Remove"
            >
                ✕
            </button>
        </div>
    );
}
