import isNil from 'lodash/isNil'

const SYNC_SOURCE = {
  MEDIAKOP: 'mediakop',
  PRODUCTION: 'production'
}

function buildCampaignRow (record) {
  if (isNil(record) || !record.get('Brief. Typ Lookup')) {
    return null
  }

  return {
    __id: record.getId(),
    name: (record.get('Brief. Typ Lookup').toString()).trim(),
    startDate: (record.get('Start/delivery date of Media/Prod')?.toString() ?? '').trim(),
    endDate: (record.get('Slut / Fakturadatum of Mediakop/Production')?.toString() ?? '').trim(),
    budget: (record.get('Sys. M Mediabudget or P Productionsbudget')?.toString() ?? '').trim(),
    measurements: (record.get('Brief. Kampanjtyp')?.toString() ?? '').trim(),
    campaignId: (record.get('Kampanjer')?.toString() ?? '').trim(),
    syncSource: (record.get('Sync Source')?.toString() ?? '').trim() === 'Dev Sync Mediakop'
      ? SYNC_SOURCE.MEDIAKOP
      : SYNC_SOURCE.PRODUCTION
  }
}

module.exports = (airtable) => {
  airtable.SYNC_SOURCE = SYNC_SOURCE

  airtable.attachCampaignRowsForCampaigns = async (campaigns) => {
    const formula = 'OR(' + campaigns.map(it => `Kampanjer = '${it.id}'`).join(', ') + ')'

    const records = await airtable.base('tblTf9sNLy464khq5').select({
      filterByFormula: formula,
      sort: [
        { field: 'Start/delivery date of Media/Prod', direction: 'asc' },
        { field: 'Slut / Fakturadatum of Mediakop/Production', direction: 'asc' },
        { field: 'Brief. Typ Lookup', direction: 'asc' }
      ]
    }).all()

    const builtRecords = records.map(it => buildCampaignRow(it)).filter(it => it !== null)

    campaigns.forEach((campaign) => {
      campaign.rows = builtRecords.filter(it => it.campaignId === campaign.id)
    })
  }
}
