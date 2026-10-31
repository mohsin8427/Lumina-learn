import { db } from '../server/db';

async function verifyPersistenceWorkflow() {
  console.log('=== VERIFYING DATABASE PERSISTENCE ACROSS SERVER RESTART ===\n');

  const testAttemptId = `persist-verify-${Date.now()}`;
  const testStudentId = 'student-maya';

  // 1. Submit a learning activity attempt via HTTP API
  console.log('1. Submitting learning activity to POST /api/progress/attempt...');
  const attemptPayload = {
    id: testAttemptId,
    studentId: testStudentId,
    subject: 'math',
    topic: 'Fraction Pizza Slices & Halves',
    gradeLevel: 'primary',
    activityType: 'quiz',
    totalQuestions: 4,
    correctAnswers: 4,
    score: 100,
    hintsUsed: 0,
    timeSpentSeconds: 45,
  };

  const submitRes = await fetch('http://localhost:3000/api/progress/attempt', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-user-role': 'student',
      'x-student-id': testStudentId,
    },
    body: JSON.stringify(attemptPayload),
  }).then((r) => r.json());

  console.log('Submit Response:', JSON.stringify(submitRes, null, 2));
  if (!submitRes.success || submitRes.recordedAttempt?.id !== testAttemptId) {
    throw new Error('Failed to record activity attempt via HTTP API');
  }
  console.log('✅ Activity attempt successfully submitted and confirmed saved.\n');

  // 2. Directly verify SQLite database record
  console.log('2. Querying SQLite database directly via Prisma...');
  const dbRecord = await db.activityAttempt.findUnique({
    where: { id: testAttemptId },
  });
  if (!dbRecord) {
    throw new Error('Record not found in database immediately after submission');
  }
  console.log(`✅ Verified in DB: ID=${dbRecord.id}, Score=${dbRecord.score}%, Timestamp=${dbRecord.timestamp}\n`);

  // 3. Test that failed writes are NOT reported as successful
  console.log('3. Testing failed database write handling...');
  const invalidPayload = {
    // missing studentId, subject, topic, gradeLevel
    score: 100,
  };
  const failRes = await fetch('http://localhost:3000/api/progress/attempt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invalidPayload),
  });
  const failData = await failRes.json();
  console.log(`HTTP Status: ${failRes.status}, Body:`, JSON.stringify(failData));
  if (failRes.status === 200 || failData.success === true) {
    throw new Error('Security defect: Failed database write was reported as successful!');
  }
  console.log('✅ Confirmed: Invalid write rejected with HTTP ' + failRes.status + ' and success: false.\n');

  // 4. Test non-existent student write
  console.log('4. Testing non-existent student write...');
  const fakeStudentPayload = {
    studentId: 'student-nonexistent-999',
    subject: 'math',
    topic: 'Addition',
    gradeLevel: 'primary',
  };
  const fakeRes = await fetch('http://localhost:3000/api/progress/attempt', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-user-role': 'admin',
    },
    body: JSON.stringify(fakeStudentPayload),
  });
  const fakeData = await fakeRes.json();
  console.log(`HTTP Status: ${fakeRes.status}, Body:`, JSON.stringify(fakeData));
  if (fakeRes.status !== 404 || fakeData.success === true) {
    throw new Error('Defect: Non-existent student write did not return 404!');
  }
  console.log('✅ Confirmed: Non-existent student write returned 404 Not Found.\n');

  console.log('Attempt ID for restart verification:', testAttemptId);
}

verifyPersistenceWorkflow().catch((err) => {
  console.error('Error during verification:', err);
  process.exit(1);
});
