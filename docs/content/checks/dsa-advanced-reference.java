import java.util.*;
import java.math.BigInteger;

// References deliberately enumerate tiny inputs or use a different mechanism.
// The checker compiles the exact guide methods into the parent class.
class DsaAdvancedReference extends DsaAdvancedCheck {
    static final Random random = new Random(2026122443L);
    static long checks;
    static final Map<String,Integer> coverage = new TreeMap<>();
    static String render(Object value) {
        String text;
        if (value instanceof int[] a) text = Arrays.toString(a);
        else if (value instanceof long[] a) text = Arrays.toString(a);
        else if (value instanceof boolean[] a) text = Arrays.toString(a);
        else if (value instanceof Object[] a) text = Arrays.deepToString(a);
        else if (value instanceof OptionalInt a) text = a.isPresent() ? Integer.toString(a.getAsInt()) : "none";
        else text = String.valueOf(value);
        return text.replace(Long.toString(FAR),"INF");
    }
    static void eq(Object actual, Object expected, String label) {
        checks++; coverage.merge(label,1,Integer::sum);
        if (!Objects.deepEquals(actual,expected)) throw new AssertionError(label+": "+render(actual)+" != "+render(expected));
    }
    static void rejects(Runnable action, String label) {
        boolean rejected = false;
        try { action.run(); } catch (IllegalArgumentException | ArithmeticException expected) { rejected = true; }
        eq(rejected,true,label);
    }
    static ListNode list(int... values) {
        ListNode dummy = new ListNode(0), tail = dummy;
        for (int value : values) { tail.next = new ListNode(value); tail = tail.next; }
        return dummy.next;
    }
    static List<Integer> listValues(ListNode node) {
        List<Integer> values = new ArrayList<>(); Set<ListNode> seen = Collections.newSetFromMap(new IdentityHashMap<>());
        while (node != null) {
            if (!seen.add(node)) throw new AssertionError("Unexpected cycle");
            values.add(node.value); node = node.next;
        }
        return values;
    }
    static int cycleExample() {
        ListNode root = list(1,2,3); root.next.next.next = root.next; return cycleEntry(root).value;
    }
    static TreeNode tree(int value, TreeNode left, TreeNode right) { return new TreeNode(value,left,right); }
    static TreeNode leaf(int value) { return tree(value,null,null); }
    static int ancestorExample() {
        TreeNode a = leaf(2), b = leaf(2); return commonAncestor(tree(6,a,b),a,b).value;
    }
    static int[] randomArray(int n, int low, int high) {
        int[] values = new int[n]; for (int i=0;i<n;i++) values[i]=low+random.nextInt(high-low+1); return values;
    }
    static int[][] copy(int[][] values) { return Arrays.stream(values).map(int[]::clone).toArray(int[][]::new); }
    static int[][] adjacency(int n, int[][] edges, boolean directed) {
        List<List<Integer>> lists = new ArrayList<>(); for (int v=0;v<n;v++) lists.add(new ArrayList<>());
        for (int[] edge:edges) { lists.get(edge[0]).add(edge[1]); if (!directed) lists.get(edge[1]).add(edge[0]); }
        return lists.stream().map(row->row.stream().mapToInt(Integer::intValue).toArray()).toArray(int[][]::new);
    }
    static int componentReference(int n, int[][] edges, int removedEdge, int removedVertex) {
        boolean[] seen = new boolean[n]; int count = 0;
        for (int start = 0; start < n; start++) if (start != removedVertex && !seen[start]) {
            count++; Deque<Integer> work = new ArrayDeque<>(); work.add(start); seen[start] = true;
            while (!work.isEmpty()) {
                int v = work.remove();
                for (int id=0;id<edges.length;id++) if (id != removedEdge) {
                    int a=edges[id][0],b=edges[id][1],next=a==v?b:b==v?a:-1;
                    if (next >= 0 && next != removedVertex && !seen[next]) { seen[next]=true; work.add(next); }
                }
            }
        }
        return count;
    }
    static long forestReference(int n, int[][] edges, int components) {
        long best = Long.MAX_VALUE;
        for (int mask=0;mask<(1<<edges.length);mask++) if (Integer.bitCount(mask)==n-components) {
            List<int[]> selected = new ArrayList<>(); long total=0;
            for (int e=0;e<edges.length;e++) if ((mask&(1<<e))!=0) { selected.add(edges[e]); total+=edges[e][2]; }
            if (componentReference(n,selected.toArray(int[][]::new),-1,-1)==components) best=Math.min(best,total);
        }
        return best;
    }
    static String eulerReference(int n, int[][] edges) {
        if (edges.length==0) return "circuit";
        boolean trail=false;
        for (int start=0;start<n;start++) {
            boolean[][] reaches=new boolean[1<<edges.length][n]; reaches[0][start]=true;
            for (int mask=0;mask<reaches.length;mask++) for (int v=0;v<n;v++) if (reaches[mask][v])
                for (int e=0;e<edges.length;e++) if ((mask&(1<<e))==0) {
                    int next=edges[e][0]==v?edges[e][1]:edges[e][1]==v?edges[e][0]:-1;
                    if (next>=0) reaches[mask|(1<<e)][next]=true;
                }
            for (int end=0;end<n;end++) if (reaches[reaches.length-1][end]) { if (end==start) return "circuit"; trail=true; }
        }
        return trail?"trail":"none";
    }
    static void undirectedGraphs() {
        for (int trial=0;trial<500;trial++) {
            int n=random.nextInt(7), m=n==0?0:random.nextInt(9); int[][] edges=new int[m][3];
            for (int[] edge:edges) { edge[0]=random.nextInt(n); edge[1]=random.nextInt(n); edge[2]=random.nextInt(9)-3; }
            int[][] original=copy(edges); int base=componentReference(n,edges,-1,-1);
            eq(components(adjacency(n,edges,false)),base,"undirected components");
            eq(joinedComponents(n,edges),base,"DSU versus graph scan");
            eq(cycleClosingEdges(n,edges),m-n+base,"cycle prefix forest identity");
            List<Integer> bridges=new ArrayList<>(), cuts=new ArrayList<>();
            for (int e=0;e<m;e++) if (componentReference(n,edges,e,-1)>base) bridges.add(e);
            for (int v=0;v<n;v++) if (componentReference(n,edges,-1,v)>base) cuts.add(v);
            eq(bridgeIds(n,edges),bridges.stream().mapToInt(Integer::intValue).toArray(),"bridge edge-removal reference");
            eq(articulationVertices(n,edges),cuts.stream().mapToInt(Integer::intValue).toArray(),"cut vertex-removal reference");
            long optimum=forestReference(n,edges,base);
            eq(kruskalForest(n,edges),new long[]{optimum,base},"Kruskal exhaustive forest");
            eq(primForest(n,edges),new long[]{optimum,base},"Prim exhaustive forest");
            eq(eulerKind(n,edges),eulerReference(n,edges),"Euler edge-state enumeration");
            boolean possible=false;
            for (int colours=0;colours<(1<<n);colours++) {
                boolean valid=true; for (int[] edge:edges) if (((colours>>edge[0])&1)==((colours>>edge[1])&1)) valid=false;
                if (valid) possible=true;
            }
            eq(bipartite(adjacency(n,edges,false)),possible,"bipartite exhaustive colouring");
            eq(edges,original,"graph examples preserve input");
        }
    }
    static long[] distanceReference(int n,int[][] edges,int start) {
        long[] distance=new long[n]; Arrays.fill(distance,FAR); distance[start]=0;
        // Copy each layer: paths use at most the current pass count, unlike the
        // authored Bellman example's valid in-place propagation.
        for (int pass=1;pass<n;pass++) {
            long[] next=distance.clone();
            for (int[] edge:edges) if (distance[edge[0]]!=FAR) next[edge[1]]=Math.min(next[edge[1]],distance[edge[0]]+edge[2]);
            distance=next;
        }
        return distance;
    }
    static int keyReference(int[][] graph,int target) {
        int n=graph.length; List<int[]> edges=new ArrayList<>();
        for (int v=0;v<n;v++) for (int key=0;key<2;key++) for (int next:graph[v]) {
            if (next==2 && key==0) continue;
            int nextKey=key==1||next==1?1:0; edges.add(new int[]{v*2+key,next*2+nextKey,1});
        }
        long[] distances=distanceReference(n*2,edges.toArray(int[][]::new),0);
        long best=Math.min(distances[target*2],distances[target*2+1]); return best==FAR?-1:(int)best;
    }
    static void directedGraphs() {
        for (int trial=0;trial<500;trial++) {
            int n=1+random.nextInt(6),m=random.nextInt(12); int[][] edges=new int[m][3];
            for (int[] edge:edges) { edge[0]=random.nextInt(n); edge[1]=random.nextInt(n); edge[2]=random.nextInt(6); }
            int[][] graph=adjacency(n,edges,true),original=copy(edges);
            boolean[][] reach=new boolean[n][n];
            for (int[] edge:edges) reach[edge[0]][edge[1]]=true;
            for (int k=0;k<n;k++) for (int i=0;i<n;i++) for (int j=0;j<n;j++) reach[i][j] |= reach[i][k]&&reach[k][j];
            boolean cycle=false; for (int i=0;i<n;i++) cycle |= reach[i][i];
            eq(directedCycle(graph),cycle,"directed cycle transitive closure");
            int[] order=dependencyOrder(graph);
            if (cycle) eq(order.length,0,"cyclic order refusal");
            else {
                eq(order.length,n,"DAG full order"); int[] positions=new int[n]; boolean[] seen=new boolean[n];
                for (int i=0;i<n;i++) { eq(seen[order[i]],false,"topological uniqueness"); seen[order[i]]=true; positions[order[i]]=i; }
                for (int[] edge:edges) eq(positions[edge[0]]<positions[edge[1]],true,"every prerequisite respected");
            }
            int[] labels=new int[n];
            for (int v=0;v<n;v++) { labels[v]=v; for (int u=0;u<v;u++) if (reach[v][u]&&reach[u][v]) { labels[v]=u; break; } }
            eq(strongGroupReference(graph),labels,"SCC transitive closure");
            long[][] pairs=allPairs(n,edges);
            for (int start=0;start<n;start++) {
                long[] reference=distanceReference(n,edges,start);
                eq(dijkstraDistances(n,edges,start),reference,"Dijkstra layered reference");
                eq(bellmanDistances(n,edges,start),reference,"Bellman nonnegative reference");
                eq(pairs[start],reference,"Floyd independent source layers");
            }
            int[][] binary=copy(edges); for (int[] edge:binary) edge[2]%=2;
            eq(zeroOneDistances(n,binary,0),distanceReference(n,binary,0),"zero-one independent layers");
            List<int[]> dag=new ArrayList<>();
            for (int[] edge:edges) if (edge[0]<edge[1]) dag.add(new int[]{edge[0],edge[1],edge[2]-3});
            int[][] signed=dag.toArray(int[][]::new);
            eq(bellmanDistances(n,signed,0),distanceReference(n,signed,0),"signed DAG distances");
            long[][] signedPairs=allPairs(n,signed);
            for (int start=0;start<n;start++) eq(signedPairs[start],distanceReference(n,signed,start),"signed all-pairs distances");
            if (n>=3) eq(movesWithKey(graph,0,n-1,1,2),keyReference(graph,n-1),"inventory expanded-state reference");
            eq(edges,original,"directed weights unchanged");
        }
    }
    static boolean subsequence(String small,String large) {
        int i=0; for (int j=0;j<large.length()&&i<small.length();j++) if (small.charAt(i)==large.charAt(j)) i++; return i==small.length();
    }
    static void otherFamilies() {
        for (int trial=0;trial<600;trial++) {
            int[] values=randomArray(random.nextInt(8),-3,3), sorted=values.clone(); Arrays.sort(sorted);
            List<Integer> reverse=new ArrayList<>(); for(int i=values.length-1;i>=0;i--) reverse.add(values[i]);
            eq(listValues(reverseLinks(list(values))),reverse,"linked reversal");
            for(int k=1;k<=values.length;k++) { List<Integer> kept=new ArrayList<>(); for(int i=0;i<values.length;i++) if(i!=values.length-k) kept.add(values[i]); eq(listValues(removeFromEnd(list(values),k)),kept,"linked removal"); }
            ListNode chain=list(values); eq(cycleEntry(chain),null,"acyclic repeated values");
            if(chain!=null) { ListNode tail=chain; while(tail.next!=null)tail=tail.next; tail.next=chain; eq(cycleEntry(chain),chain,"cycle identity"); }
            long sum=0; for(int value:values)sum+=value; eq(sumFrom(values,0),sum,"recursive sum");
            if(values.length>0)eq(rangeMaximum(values,0,values.length),sorted[sorted.length-1],"recursive maximum");
            eq(mergeRuns(new int[][]{sorted,new int[0]}),Arrays.stream(sorted).boxed().toList(),"heap merge");
            List<Double> medians=prefixMedians(values);
            for(int end=1;end<=values.length;end++){int[] prefix=Arrays.copyOf(values,end);Arrays.sort(prefix);double median=end%2==1?prefix[end/2]:((long)prefix[end/2-1]+prefix[end/2])/2.0;eq(medians.get(end-1),median,"heap median sort reference");eq(kthLargest(values,end),OptionalInt.of(sorted[values.length-end]),"heap rank");}
            eq(maskSubsets(values).size(),1<<values.length,"mask subset count");
            eq(allSubsets(values).size(),1<<values.length,"recursive subset count");
            int best=0; for(int mask=0;mask<(1<<values.length);mask++){int length=0,previous=0;boolean valid=true;for(int i=0;i<values.length;i++)if((mask&(1<<i))!=0){if(length>0&&values[i]<=previous)valid=false;previous=values[i];length++;}if(valid)best=Math.max(best,length);}
            eq(increasingLength(values),best,"LIS exhaustive subsequences");
            int n=random.nextInt(7),capacity=random.nextInt(12);int[] weights=randomArray(n,1,5),worth=randomArray(n,-2,7);long optimum=0;
            for(int mask=0;mask<(1<<n);mask++){int weight=0;long value=0;for(int i=0;i<n;i++)if((mask&(1<<i))!=0){weight+=weights[i];value+=worth[i];}if(weight<=capacity)optimum=Math.max(optimum,value);}
            eq(zeroOneValue(weights,worth,capacity),optimum,"zero-one exhaustive choices");
            int x=random.nextInt(),y=random.nextInt();eq(intGcd(x,y),BigInteger.valueOf(x).gcd(BigInteger.valueOf(y)).longValue(),"GCD library reference");eq(oneBits(x),Integer.bitCount(x),"bit count library reference");
            eq(exactPower(2,trial%30),BigInteger.ONE.shiftLeft(trial%30),"recursive exact power");
            StringBuilder text=new StringBuilder(),pattern=new StringBuilder();for(int i=random.nextInt(9);i>0;i--)text.append((char)('a'+random.nextInt(2)));for(int i=random.nextInt(5);i>0;i--)pattern.append((char)('a'+random.nextInt(2)));
            String a=text.toString(),b=pattern.toString();List<Integer> starts=new ArrayList<>();for(int i=0;i+b.length()<=a.length();i++)if(a.startsWith(b,i))starts.add(i);
            eq(exactMatches(a,b),starts,"KMP direct comparison");eq(filteredMatches(a,b),starts,"hash exact comparison");
            int[] z=new int[a.length()];for(int i=1;i<a.length();i++)while(i+z[i]<a.length()&&a.charAt(z[i])==a.charAt(i+z[i]))z[i]++;eq(zValues(a),z,"Z direct comparison");
            int longest=0;for(int mask=0;mask<(1<<b.length());mask++){StringBuilder candidate=new StringBuilder();for(int i=0;i<b.length();i++)if((mask&(1<<i))!=0)candidate.append(b.charAt(i));if(subsequence(candidate.toString(),a))longest=Math.max(longest,candidate.length());}
            String lcs=commonSubsequence(a,b);eq(lcs.length(),longest,"LCS exhaustive length");eq(subsequence(lcs,a)&&subsequence(lcs,b),true,"LCS valid reconstruction");
            String[] words={a,b};boolean exact=a.equals(b),prefix=a.startsWith(b);boolean[] query=trieQuery(new String[]{a},b);eq(query,new boolean[]{prefix,exact},"trie string reference");eq(wildcardWord(words,b),true,"trie exact wildcard boundary");
        }
        BigInteger previous=BigInteger.ZERO,current=BigInteger.ONE;for(int n=0;n<=80;n++){eq(memoFibonacci(n),previous,"memo iterative reference");BigInteger next=previous.add(current);previous=current;current=next;}
        for(int n=0;n<=12;n++)for(int k=0;k<=n;k++){int count=0;for(int mask=0;mask<(1<<n);mask++)if(Integer.bitCount(mask)==k)count++;eq(chooseCount(n,k),BigInteger.valueOf(count),"combination exhaustive count");}
        rejects(()->dijkstraDistances(2,new int[][]{{0,1,-1}},0),"negative Dijkstra rejection");
        rejects(()->zeroOneDistances(2,new int[][]{{0,1,2}},0),"nonbinary weight rejection");
        rejects(()->bellmanDistances(2,new int[][]{{0,1,-1},{1,0,0}},0),"reachable negative cycle rejection");
        rejects(()->allPairs(2,new int[][]{{0,1,-1},{1,0,0}}),"all-pairs negative cycle rejection");
        eq(bellmanDistances(4,new int[][]{{0,1,3},{2,3,-2},{3,2,1}},0),new long[]{0,3,FAR,FAR},"unreachable negative cycle");
        eq(minimumCoins(new int[]{1,3,4},6),2,"coin greedy counterexample");eq(minimumCoins(new int[]{4},6),-1,"unreachable amount");
        eq(boardWord(new char[][]{{'a','b'}},"aba"),false,"no cell reuse");eq(matrixChain(new int[]{2,3,4,2}),36L,"matrix split arithmetic");
        eq(assignmentCost(new int[][]{{4,1},{2,5}}),3L,"assignment arithmetic");eq(digitSumReference(20,2),3,"digit boundary arithmetic");
        eq(treeSummary(tree(3,leaf(1),leaf(5))),new int[]{2,2},"tree diameter convention");eq(maximumTreePath(tree(-5,leaf(-2),leaf(-7))),-2L,"negative nonempty tree path");
        eq(rootLeafSum(tree(4,leaf(-1),null),4),false,"real leaf required");eq(minimumLeafDepth(tree(1,null,leaf(2))),2,"one-child minimum depth");
        eq(strictBst(tree(6,null,tree(9,leaf(4),null))),false,"ancestor BST bound");eq(commonAncestor(leaf(1),leaf(1),leaf(1)),null,"missing identity");
        eq(independentTree(tree(4,leaf(3),leaf(3))),6L,"tree selected state");eq(assignedRangeReference(new int[]{2,3,4},1,8,0,3),14L,"updated sum reference");
        eq(rangeMinimumReference(new int[]{1,7,4},1,3),4,"minimum has no inverse");eq(addedTotalReference(new int[]{1,2,3},0,2,4),14L,"range add arithmetic");
    }
    static void run() {
        undirectedGraphs(); directedGraphs(); otherFamilies();
        System.out.println("REFERENCE assertions: "+checks);
        System.out.println("REFERENCE coverage: "+coverage);
    }
}
