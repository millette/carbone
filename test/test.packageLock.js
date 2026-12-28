var assert = require('assert');
var packageLock = require('../package-lock.json');

describe('package-lock.json', function () {
  it('should only use the public npm registry. The CI cannot reach a local one', function () {
    var _wrongPackages = Object.entries(packageLock.packages)
      .filter(([, pkg]) => pkg.resolved && !pkg.resolved.startsWith('https://registry.npmjs.org/'))
      .map(([name, pkg]) => `${name}: ${pkg.resolved}`);
    assert.deepEqual(_wrongPackages, []);
  });
});
