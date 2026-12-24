import { onScopeDispose, toValue, watchEffect, type MaybeRefOrGetter } from 'vue';

export function useExtensionTitle(name: MaybeRefOrGetter<string>) {
    const originalTitle = document.title;
    const siteTitle = originalTitle.replace(/\s*[-–—|]\s*$/, '').trim();
    let appliedTitle = '';

    watchEffect(() => {
        const extensionName = toValue(name).trim() || 'Aufgaben';
        appliedTitle = siteTitle ? `${extensionName} - ${siteTitle}` : extensionName;
        document.title = appliedTitle;
    });

    onScopeDispose(() => {
        if (document.title === appliedTitle) document.title = originalTitle;
    });
}
