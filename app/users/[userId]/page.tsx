interface userIdPageProps {
  params: Promise<{
    userId: string;
  }>;
}

export default async function IdPage({ params }: userIdPageProps) {
  const {userId} = await params;
  return <div>userId: {userId}</div>;
}
