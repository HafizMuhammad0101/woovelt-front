"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to providers page when dashboard loads
    router.replace('/admin/providers');
  }, [router]);

  return null;
}

