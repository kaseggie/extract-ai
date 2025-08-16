import { Box, Container, Heading, Text } from '@chakra-ui/react';

function App() {
  return (
    <Container maxW="container.xl" py={8}>
      <Box textAlign="center">
        <Heading size="2xl" mb={4}>
          UI Start
        </Heading>
        <Text fontSize="lg" color="gray.600">
          Ready to build with Chakra UI v3 and Bun
        </Text>
      </Box>
    </Container>
  );
}

export default App;