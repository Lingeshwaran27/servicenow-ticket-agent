const axios = require('axios');
require('dotenv').config();

class ServiceNowClient {
  constructor() {
    const auth = Buffer.from(`${process.env.SN_USERNAME}:${process.env.SN_PASSWORD}`).toString('base64');

    this.http = axios.create({
      baseURL: `${process.env.SN_INSTANCE_URL}/api/now/v1`,
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      }
    });
  }

  async getAllIncidents() {
    const response = await this.http.get('/table/incident?sysparm_limit=10');
    return response.data.result;
  }

  async createIncident(incidentBody) {
    const response = await this.http.post('/table/incident', incidentBody);
    return response.data.result;
  }

  async getIncidentByNumber(number) {
    const response = await this.http.get(`/table/incident?sysparm_query=number=${number}&sysparm_limit=1`);
    return response.data.result.length ? response.data.result[0] : null;
  }

  async deleteIncidentByNumber(number) {
    const incident = await this.getIncidentByNumber(number);
    if (!incident) return false;
    await this.http.delete(`/table/incident/${incident.sys_id}`);
    return true;
  }

  async updateIncidentByNumber(number, updateData) {
    const incident = await this.getIncidentByNumber(number);
    if (!incident) return null;
    const response = await this.http.patch(`/table/incident/${incident.sys_id}`, updateData);
    return response.data.result;
  }
}

module.exports = ServiceNowClient;