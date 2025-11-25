import isNil from 'lodash/isNil'

function buildUser (record) {
  if (isNil(record) || !record.get('email')) {
    return null
  }

  return {
    __id: record.getId(),
    email: record.get('email'),
    name: (record.get('name')?.toString() ?? '').trim(),
    passwordHash: (record.get('password_hash')?.toString() ?? '').trim(),
    externalDashboardUrl: (record.get('Se övergripande dashboard')?.toString() ?? '').trim()
  }
}

module.exports = (airtable) => {
  airtable.findUserByEmail = async (value) => {
    const records = await airtable.base('sys.users').select({
      maxRecords: 1,
      filterByFormula: `email = '${airtable.escape(value)}'`
    }).firstPage()

    return buildUser(records[0])
  }

  airtable.findUserByPk = async (pk) => {
    const record = await airtable.base('tblQlPltrGgx4MafH').find(pk)
    return buildUser(record)
  }
}
