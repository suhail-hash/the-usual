import { expect, test } from 'vitest'
import type { Client } from '../../shared/db/db'
import { searchClients } from './searchClients'

const clients: Client[] = ['José Müller', 'Marcus Reed', 'أحمد علي'].map((name) => ({ id: name, name, createdAt: 0 }))
const find = (query: string) => searchClients(clients, query).map((client) => client.name)

test('finds part of a name, ignoring capitals', () => expect(find('REE')).toEqual(['Marcus Reed']))
test('ignores accents', () => expect(find('jose mull')).toEqual(['José Müller']))
test('finds words in any order', () => expect(find('reed mar')).toEqual(['Marcus Reed']))
test('finds Arabic names typed without hamza', () => expect(find('احمد')).toEqual(['أحمد علي']))
test('shows everyone for an empty search', () => expect(find('  ')).toHaveLength(3))
test('shows nobody when nothing matches', () => expect(find('xyz')).toEqual([]))
