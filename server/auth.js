import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from './db.js';
const secret = process.env.JWT_SECRET || 'dev-only-change-me';
export const demoPassword = 'Admin123!';
export function ensureDemoUser(){
  const user=db.prepare('SELECT * FROM users WHERE email=?').get('admin@codveda.dev');
  if(user && !bcrypt.compareSync(demoPassword,user.password_hash)){db.prepare('UPDATE users SET password_hash=? WHERE id=?').run(bcrypt.hashSync(demoPassword,10),user.id);}
}
export function publicUser(user){return {id:user.id,name:user.name,email:user.email,role:user.role,createdAt:user.created_at};}
export function issueToken(user){return jwt.sign({sub:user.id,email:user.email,role:user.role},secret,{expiresIn:'8h'});}
export function readToken(req){const cookie=req.cookies?.codveda_token; const header=req.headers.authorization?.replace(/^Bearer\s+/,''); return cookie||header;}
export function requireAuth(req,res,next){try{const token=readToken(req); if(!token) throw new Error('missing token'); req.user=jwt.verify(token,secret); next();}catch{res.status(401).json({error:'AUTH_REQUIRED',message:'Sign in to continue'});}}
export function requireAdmin(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({error:'ADMIN_REQUIRED',message:'Administrator access is required'}); next();}
export function passwordIsStrong(password){return typeof password==='string' && password.length>=8;}
export async function hashPassword(password){return bcrypt.hash(password,10);}
export async function verifyPassword(password,hash){return bcrypt.compare(password,hash);}
