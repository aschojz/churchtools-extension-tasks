import { describe, expect, it } from 'vitest';
import { effectScope, ref } from 'vue';
import { useExtensionTitle } from '../src/composables/useExtensionTitle';

describe('extension tab title', () => {
    it('uses the configured name after loading without accumulating title prefixes', async () => {
        const { nextTick } = await import('vue');
        document.title = 'Meine Gemeinde -';
        const name = ref('Aufgaben');
        const scope = effectScope();
        scope.run(() => useExtensionTitle(name));
        expect(document.title).toBe('Aufgaben - Meine Gemeinde');
        name.value = 'Teamplanung';
        await nextTick();
        expect(document.title).toBe('Teamplanung - Meine Gemeinde');
        scope.stop();
        expect(document.title).toBe('Meine Gemeinde -');
    });

    it('falls back to Aufgaben and handles an empty host title', () => {
        document.title = '';
        const scope = effectScope();
        scope.run(() => useExtensionTitle('  '));
        expect(document.title).toBe('Aufgaben');
        scope.stop();
    });

    it('does not overwrite a title set by the host during unmount', () => {
        document.title = 'Gemeinde';
        const scope = effectScope();
        scope.run(() => useExtensionTitle('Planung'));
        document.title = 'Kalender';
        scope.stop();
        expect(document.title).toBe('Kalender');
    });
});
