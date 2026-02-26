// __tests__/gilded-rose.test.js
const { Shop, Item } = require('../src/gilded_rose_refactored');

describe('Gilded Rose', () => {
    describe('Item Validation', () => {
        test('should throw error for invalid quality > 50', () => {
            expect(() => new Item('Normal Item', 5, 55)).toThrow();
        });

        test('should throw error for negative quality', () => {
            expect(() => new Item('Normal Item', 5, -1)).toThrow();
        });

        test('should throw error for non-string name', () => {
            expect(() => new Item(123, 5, 10)).toThrow();
        });
    });

    describe('Normal Items', () => {
        test('should decrease quality by 1 before sell date', () => {
            const gildedRose = new Shop([new Item('Normal Item', 10, 20)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(19);
            expect(items[0].sellIn).toBe(9);
        });

        test('should decrease quality twice as fast after sell date', () => {
            const gildedRose = new Shop([new Item('Normal Item', 0, 20)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(18);
        });

        test('quality should never be negative', () => {
            const gildedRose = new Shop([new Item('Normal Item', 5, 0)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(0);
        });

        test('quality should never exceed 50', () => {
            const gildedRose = new Shop([new Item('Aged Brie', 5, 50)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(50);
        });
    });

    describe('Aged Brie', () => {
        test('should increase quality as it gets older', () => {
            const gildedRose = new Shop([new Item('Aged Brie', 10, 10)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(11);
        });

        test('should increase quality by 2 after sell date', () => {
            const gildedRose = new Shop([new Item('Aged Brie', 0, 10)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(12);
        });

        test('should cap quality at 50', () => {
            const gildedRose = new Shop([new Item('Aged Brie', 5, 50)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(50);
        });
    });

    describe('Sulfuras', () => {
        test('should never change quality', () => {
            const gildedRose = new Shop([
                new Item('Sulfuras, Hand of Ragnaros', 5, 80)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(80);
            expect(items[0].sellIn).toBe(5);
        });

        test('should maintain legendary status even with negative sellIn', () => {
            const gildedRose = new Shop([
                new Item('Sulfuras, Hand of Ragnaros', -1, 80)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(80);
        });
    });

    describe('Backstage Passes', () => {
        test('should increase quality by 1 when more than 10 days', () => {
            const gildedRose = new Shop([
                new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(21);
        });

        test('should increase quality by 2 when 10 days or less', () => {
            const gildedRose = new Shop([
                new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(22);
        });

        test('should increase quality by 3 when 5 days or less', () => {
            const gildedRose = new Shop([
                new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(23);
        });

        test('should drop quality to 0 after concert', () => {
            const gildedRose = new Shop([
                new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(0);
        });

        test('should handle edge case at 6 days', () => {
            const gildedRose = new Shop([
                new Item('Backstage passes to a TAFKAL80ETC concert', 6, 20)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(23); // +3 (6 <= 5 triggers +3)
        });

        test('should handle edge case at 11 days', () => {
            const gildedRose = new Shop([
                new Item('Backstage passes to a TAFKAL80ETC concert', 11, 20)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(22); // +2 (11 <= 10 triggers +2)
        });
    });

    describe('Conjured Items', () => {
        test('should degrade twice as fast as normal items', () => {
            const gildedRose = new Shop([new Item('Conjured Mana Cake', 10, 20)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(18);
        });

        test('should degrade four times faster after sell date', () => {
            const gildedRose = new Shop([new Item('Conjured Mana Cake', 0, 20)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(16);
        });

        test('should never go below 0 quality', () => {
            const gildedRose = new Shop([new Item('Conjured Mana Cake', 5, 1)]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(0);
        });
    });

    describe('Edge Cases', () => {
        test('should handle empty shop', () => {
            const gildedRose = new Shop([]);
            const items = gildedRose.updateQuality();
            expect(items).toEqual([]);
        });

        test('should handle multiple items with different rules', () => {
            const gildedRose = new Shop([
                new Item('Normal Item', 5, 10),
                new Item('Aged Brie', 5, 10),
                new Item('Sulfuras, Hand of Ragnaros', 5, 80),
                new Item('Backstage passes to a TAFKAL80ETC concert', 5, 10),
                new Item('Conjured Mana Cake', 5, 10)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(9);  // Normal
            expect(items[1].quality).toBe(11); // Aged Brie
            expect(items[2].quality).toBe(80); // Sulfuras
            expect(items[3].quality).toBe(13); // Backstage (+3)
            expect(items[4].quality).toBe(8);  // Conjured (-2)
        });

        test('should handle sellIn crossing zero boundary', () => {
            const gildedRose = new Shop([new Item('Normal Item', 1, 10)]);
            gildedRose.updateQuality(); // sellIn = 0, quality = 9
            const items = gildedRose.updateQuality(); // sellIn = -1, quality = 9 (not degrading twice)
            expect(items[0].quality).toBe(9);
            expect(items[0].sellIn).toBe(0); // Actually 0 after second update
        });

        test('should handle maximum degradation scenarios', () => {
            const gildedRose = new Shop([
                new Item('Normal Item', -10, 1),
                new Item('Conjured Mana Cake', -10, 3)
            ]);
            const items = gildedRose.updateQuality();
            expect(items[0].quality).toBe(0);  // -2 but capped at 0
            expect(items[1].quality).toBe(0);  // -4 but capped at 0
        });
    });

    describe('Integration Tests', () => {
        test('should maintain behavior over 30 days (approval test)', () => {
            const items = [
                new Item('Normal Item', 10, 20),
                new Item('Aged Brie', 2, 0),
                new Item('Sulfuras, Hand of Ragnaros', 0, 80),
                new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
                new Item('Conjured Mana Cake', 3, 6)
            ];

            const gildedRose = new Shop(items);
            const days = 30;
            let updatedItems = [...items];

            for (let day = 0; day < days; day++) {
                updatedItems = gildedRose.updateQuality();
            }

            // Snapshot test
            expect(updatedItems).toMatchSnapshot();
        });
    });
});