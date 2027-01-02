import { describe,it,expect,vi } from 'vitest';
import { createSheetProgressSession } from './sheetProgress';

const deferred=()=>{let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no;});return {promise,resolve,reject};};
describe('serialized sheet progress',()=>{
  it('blocks overlapping toggles and accepts the server state after acknowledgement',async()=>{
    const pending=deferred(),states=[];
    const toggle=vi.fn(()=>pending.promise);
    const session=createSheetProgressSession({load:async()=>({data:{solvedProblems:['a']}}),toggle,onChange:value=>states.push(value)});
    await session.load();
    const first=session.toggle('b');await session.toggle('a');
    expect(toggle).toHaveBeenCalledTimes(1);
    expect(states.at(-1).solved).toEqual(['a','b']);
    pending.resolve({data:{solvedProblems:['a','b']}});await first;
    expect(states.at(-1).pending).toBe(null);expect(states.at(-1).ready).toBe(true);
  });
  it('restores the last display after an uncertain write, then requires a read before another toggle',async()=>{
    const states=[];let loads=0;
    const toggle=vi.fn().mockRejectedValue(new Error('lost acknowledgement'));
    const session=createSheetProgressSession({load:async()=>({data:{solvedProblems:loads++?['a','b']:['a']}}),toggle,onChange:state=>states.push(state)});
    await session.load();await session.toggle('b');await session.toggle('b');
    expect(toggle).toHaveBeenCalledTimes(1);expect(states.at(-1).solved).toEqual(['a']);expect(states.at(-1).ready).toBe(false);
    await session.load();expect(states.at(-1).solved).toEqual(['a','b']);expect(states.at(-1).ready).toBe(true);
  });
  it('ignores responses after an account or sheet stops owning the session',async()=>{
    const load=deferred(),onChange=vi.fn();const session=createSheetProgressSession({load:()=>load.promise,toggle:vi.fn(),onChange});
    const running=session.load();session.stop();const before=onChange.mock.calls.length;
    load.resolve({data:{solvedProblems:['private-old-account']}});await running;
    expect(onChange).toHaveBeenCalledTimes(before);
  });
});
