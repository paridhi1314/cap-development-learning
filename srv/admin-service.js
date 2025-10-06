const cds = require('@sap/cds');

class AdminService extends cds.ApplicationService {

  async init() {
    const { Authors } = this.entities;

    // call super.init() first and wait for the service instance
    const srv = await super.init();

    // now register your handler on that instance
    srv.before(['CREATE','UPDATE'], Authors, this.validateLifeDate);

    console.log('>>> AdminService loaded');
    return srv;
  }

  validateLifeDate(req) {
    const { dateOfBirth, dateOfDeath } = req.data;
    if (!dateOfBirth || !dateOfDeath) return;

    const birth = new Date(dateOfBirth);
    const dead = new Date(dateOfDeath);

    if(dead < birth){
      req.error('DEATH_BEFORE_BIRTH', [dateOfDeath,dateOfBirth]);
    }
    // if (new Date(dateOfDeath) < new Date(dateOfBirth)) {
    //   req.error(400, `dateOfDeath (${dateOfDeath}) is before dateOfBirth (${dateOfBirth})`);
    // }
  }
}

module.exports = AdminService;