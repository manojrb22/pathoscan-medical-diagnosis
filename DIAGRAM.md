```mermaid
graph TD
    A[User] --> B{Select Symptoms};
    B --> C{View Matched Diseases};
    C --> D[View Confidence Level];
    A --> E{Navigate Pages};
    E --> F[Home Page];
    E --> G[About Page];
    
    subgraph "Symptom Selection"
        B
    end
    
    subgraph "Results Display"
        C
        D
    end

    subgraph "General Navigation"
        E
        F
        G
    end
``` 