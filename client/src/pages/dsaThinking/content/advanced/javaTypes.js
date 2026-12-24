// Shared teaching types/helpers. Importing a type must not import another guide.
export const unionType = `static class UnionGroups {
    int[] parent, size;
    int count;
    UnionGroups(int n) {
        parent = new int[n]; size = new int[n]; count = n;
        for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
    }
    int find(int v) {
        while (v != parent[v]) { parent[v] = parent[parent[v]]; v = parent[v]; }
        return v;
    }
    boolean join(int a, int b) {
        a = find(a); b = find(b); if (a == b) return false;
        if (size[a] < size[b]) { int temporary = a; a = b; b = temporary; }
        parent[b] = a; size[a] += size[b]; count--; return true;
    }
}`;
export const distanceLimit = 'static final long FAR = Long.MAX_VALUE / 4;';
export const weightedType = `static List<List<int[]>> weightedGraph(int n, int[][] edges, boolean undirected) {
    List<List<int[]>> graph = new ArrayList<>();
    for (int v = 0; v < n; v++) graph.add(new ArrayList<>());
    for (int[] edge : edges) {
        graph.get(edge[0]).add(new int[]{edge[1],edge[2]});
        if (undirected) graph.get(edge[1]).add(new int[]{edge[0],edge[2]});
    }
    return graph;
}`;
