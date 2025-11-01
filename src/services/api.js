export async function getPatientData() {
  const username = "coalition";
  const password = "skills-test";
  const token = btoa(`${username}:${password}`);

  const response = await fetch(
    "https://fedskillstest.coalitiontechnologies.workers.dev",
    {
      method: "GET",
      headers: {
        Authorization: `Basic ${token}`,
      },
    }
  );

  const data = await response.json();

  // Filter for Jessica Taylor only
  const jessica = data.find((p) => p.name === "Jessica Taylor");
  return jessica;
}
