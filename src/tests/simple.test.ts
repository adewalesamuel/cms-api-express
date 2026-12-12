import {test, describe, expect} from 'vitest';

describe('assertons', () => {
    test('test assertion', () => {
        expect.assert("name".length === 4);
    })
});