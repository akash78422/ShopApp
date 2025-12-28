import { Product, Category } from '../types';

export const CATEGORIES: Category[] = [
    { id: '1', name: 'All' },
    { id: 'cycle', name: 'Cycle' },
    { id: 'road', name: 'Road' },
    { id: 'mountain', name: 'Mountain' },
    { id: 'helmet', name: 'Helmet' },
];

export const PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'PEUGEOT - LR01',
        category: 'Road',
        price: 1999.99,
        image: 'whiteCycle',
        description: 'The Speedster 3000 is built for speed and aerodynamic efficiency. Perfect for long rides and racing.',
        specs: {
            Frame: 'Carbon Fiber',
            Weight: '7.5kg',
            Gear: 'Shimano 105',
        },
        discount: 10,
    },
    {
        id: '2',
        name: 'SMITH - Trade',
        category: 'Road',
        price: 120,
        image: 'helmet',
        description: 'Conquer any trail with the Mountain King. Robust suspension and durable frame.',
        specs: {
            Frame: 'Aluminum Alloy',
            Weight: '12.5kg',
            Suspension: 'Full',
        },
    },
    {
        id: '3',
        name: 'PILOT - Chromoly',
        category: 'Urban',
        price: 599.99,
        image: 'blackCycle',
        description: 'Stylish and comfortable for city commuting. Features a lightweight frame and smooth gears.',
        specs: {
            Frame: 'Steel',
            Weight: '10kg',
            Gear: 'Single Speed',
        },
    },
    {
        id: '4',
        name: 'Road Warrior',
        category: 'Road',
        price: 1599.99,
        image: 'blackCycle',
        description: 'Dominating performance on the tarmac. Designed for serious cyclists.',
        specs: {
            Frame: 'Ultra Light Carbon',
            Weight: '6.8kg',
            Gear: 'SRAM Red',
        },
    },
];
