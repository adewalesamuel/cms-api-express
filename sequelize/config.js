module.exports = {
  development: {
    username: 'root',
    password: null,
    database: '',
    storage: ':memory:',
    host: null,
    dialect: 'sqlite',
  },
  test: {
   username: 'root',
    password: null,
    database: '',
    storage: ':memory:',
    host: null,
    dialect: 'sqlite',
  },
  production: {
    username: 'root',
    password: null,
    database: '',
    storage: ':memory:',
    host: null,
    dialect: 'sqlite',
    dialectOptions: {
      bigNumberStrings: true,
      // ssl: {
      //   ca: fs.readFileSync(__dirname + '/mysql-ca-main.crt'),
      // },
    },
  },
};