/** Texts with a number have one form per plural rule. Arabic will need six. */
export type Text = string | ({ other: string } & Partial<Record<Intl.LDMLPluralRule, string>>)

export const en = {
  cancel: 'Cancel',
  close: 'Close',
  'app.version': 'Version',
  'update.ready': 'A new version is ready',
  'update.apply': 'Update',

  'clients.title': 'Who’s in the chair?',
  'clients.recent': 'Recent faces',
  'clients.count': { one: '{count} client', other: '{count} clients' },
  'clients.add': 'Add a client',
  'clients.empty.title': 'Who’s your first regular?',
  'clients.empty.text': 'Add a name and one photo. Next time you’ll know their face before they sit down.',
  'clients.empty.add': 'Add first client',

  'search.label': 'Search a name',
  'search.none': 'Nobody called “{name}” yet',
  'search.add': 'Add {name}',

  'newClient.title': 'New client',
  'newClient.name': 'Name',
  'newClient.name.missing': 'Type a name first',
  'newClient.save': 'Save client',
  'newClient.saving': 'Saving…',
  'newClient.failed': 'This client wasn’t saved. Your phone may be out of space. Free some up and try again.',

  'photo.add': 'Add a photo',
  'photo.change': 'Change photo',
  'photo.sheet': 'Photo of the client',
  'photo.take': 'Take a photo',
  'photo.take.hint': 'Opens your camera',
  'photo.choose': 'Choose from your phone',
  'photo.choose.hint': 'Old photos work too',
  'photo.preparing': 'Getting the photo ready…',
  'photo.failed': 'That photo couldn’t be opened. Try another one.',
} satisfies Record<string, Text>

export type TextKey = keyof typeof en
