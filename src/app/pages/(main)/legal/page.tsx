import { redirect } from 'next/navigation';

// This page was an empty placeholder. Visitors are sent to the Terms and Conditions.
export default function Legal() {
    redirect('/pages/terms');
}
