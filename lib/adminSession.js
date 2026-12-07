import { getAdmin } from '@/lib/auth';

export async function getAdminSession() {
  return getAdmin();
}
