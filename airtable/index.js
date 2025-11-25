import Airtable from 'airtable'
import campaign from './campaign'
import campaignRow from './campaign-row'
import user from './user'

if (typeof process.env.API_KEY === 'undefined') {
  throw new Error('API_KEY env var is not provided')
} else if (typeof process.env.BASE_KEY === 'undefined') {
  throw new Error('BASE_KEY env var is not provided')
}

Airtable.configure({ apiKey: process.env.API_KEY })

const airtable = {
  base: new Airtable().base(process.env.BASE_KEY),
  escape: (val) => val.replaceAll('\'', '\\\'')
}

campaign(airtable)
campaignRow(airtable)
user(airtable)

module.exports = airtable
