import bcrypt from 'bcryptjs';
const password=process.argv[2]; if(!password||password.length<12){console.error('Укажите пароль длиной не менее 12 символов');process.exit(1);}
console.log(await bcrypt.hash(password,12));